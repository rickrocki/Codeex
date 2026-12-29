.class public final Lcom/swmansion/enriched/markdown/styles/ListStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;


# instance fields
.field private final bulletColor:I

.field private final bulletSize:F

.field private final color:I

.field private final fontFamily:Ljava/lang/String;

.field private final fontSize:F

.field private final fontWeight:Ljava/lang/String;

.field private final gapWidth:F

.field private final itemSpacing:F

.field private final lineHeight:F

.field private final marginBottom:F

.field private final marginLeft:F

.field private final marginTop:F

.field private final markerColor:I

.field private final markerFontWeight:Ljava/lang/String;

.field private final markerMinWidth:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/ListStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(FLjava/lang/String;Ljava/lang/String;IFFFIFFILjava/lang/String;FFF)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 18
    .line 19
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 20
    .line 21
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 22
    .line 23
    iput p6, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 24
    .line 25
    iput p7, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 26
    .line 27
    iput p8, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 28
    .line 29
    iput p9, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 30
    .line 31
    iput p10, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 32
    .line 33
    iput p11, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 34
    .line 35
    iput-object p12, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 36
    .line 37
    iput p13, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 38
    .line 39
    iput p14, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 40
    .line 41
    iput p15, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 42
    .line 43
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/ListStyle;FLjava/lang/String;Ljava/lang/String;IFFFIFFILjava/lang/String;FFFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/ListStyle;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p16

    .line 4
    .line 5
    and-int/lit8 v2, v1, 0x1

    .line 6
    .line 7
    if-eqz v2, :cond_0

    .line 8
    .line 9
    iget v2, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move/from16 v2, p1

    .line 13
    .line 14
    :goto_0
    and-int/lit8 v3, v1, 0x2

    .line 15
    .line 16
    if-eqz v3, :cond_1

    .line 17
    .line 18
    iget-object v3, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 19
    .line 20
    goto :goto_1

    .line 21
    :cond_1
    move-object/from16 v3, p2

    .line 22
    .line 23
    :goto_1
    and-int/lit8 v4, v1, 0x4

    .line 24
    .line 25
    if-eqz v4, :cond_2

    .line 26
    .line 27
    iget-object v4, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 28
    .line 29
    goto :goto_2

    .line 30
    :cond_2
    move-object/from16 v4, p3

    .line 31
    .line 32
    :goto_2
    and-int/lit8 v5, v1, 0x8

    .line 33
    .line 34
    if-eqz v5, :cond_3

    .line 35
    .line 36
    iget v5, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 37
    .line 38
    goto :goto_3

    .line 39
    :cond_3
    move/from16 v5, p4

    .line 40
    .line 41
    :goto_3
    and-int/lit8 v6, v1, 0x10

    .line 42
    .line 43
    if-eqz v6, :cond_4

    .line 44
    .line 45
    iget v6, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 46
    .line 47
    goto :goto_4

    .line 48
    :cond_4
    move/from16 v6, p5

    .line 49
    .line 50
    :goto_4
    and-int/lit8 v7, v1, 0x20

    .line 51
    .line 52
    if-eqz v7, :cond_5

    .line 53
    .line 54
    iget v7, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 55
    .line 56
    goto :goto_5

    .line 57
    :cond_5
    move/from16 v7, p6

    .line 58
    .line 59
    :goto_5
    and-int/lit8 v8, v1, 0x40

    .line 60
    .line 61
    if-eqz v8, :cond_6

    .line 62
    .line 63
    iget v8, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 64
    .line 65
    goto :goto_6

    .line 66
    :cond_6
    move/from16 v8, p7

    .line 67
    .line 68
    :goto_6
    and-int/lit16 v9, v1, 0x80

    .line 69
    .line 70
    if-eqz v9, :cond_7

    .line 71
    .line 72
    iget v9, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 73
    .line 74
    goto :goto_7

    .line 75
    :cond_7
    move/from16 v9, p8

    .line 76
    .line 77
    :goto_7
    and-int/lit16 v10, v1, 0x100

    .line 78
    .line 79
    if-eqz v10, :cond_8

    .line 80
    .line 81
    iget v10, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 82
    .line 83
    goto :goto_8

    .line 84
    :cond_8
    move/from16 v10, p9

    .line 85
    .line 86
    :goto_8
    and-int/lit16 v11, v1, 0x200

    .line 87
    .line 88
    if-eqz v11, :cond_9

    .line 89
    .line 90
    iget v11, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 91
    .line 92
    goto :goto_9

    .line 93
    :cond_9
    move/from16 v11, p10

    .line 94
    .line 95
    :goto_9
    and-int/lit16 v12, v1, 0x400

    .line 96
    .line 97
    if-eqz v12, :cond_a

    .line 98
    .line 99
    iget v12, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 100
    .line 101
    goto :goto_a

    .line 102
    :cond_a
    move/from16 v12, p11

    .line 103
    .line 104
    :goto_a
    and-int/lit16 v13, v1, 0x800

    .line 105
    .line 106
    if-eqz v13, :cond_b

    .line 107
    .line 108
    iget-object v13, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 109
    .line 110
    goto :goto_b

    .line 111
    :cond_b
    move-object/from16 v13, p12

    .line 112
    .line 113
    :goto_b
    and-int/lit16 v14, v1, 0x1000

    .line 114
    .line 115
    if-eqz v14, :cond_c

    .line 116
    .line 117
    iget v14, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 118
    .line 119
    goto :goto_c

    .line 120
    :cond_c
    move/from16 v14, p13

    .line 121
    .line 122
    :goto_c
    and-int/lit16 v15, v1, 0x2000

    .line 123
    .line 124
    if-eqz v15, :cond_d

    .line 125
    .line 126
    iget v15, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 127
    .line 128
    goto :goto_d

    .line 129
    :cond_d
    move/from16 v15, p14

    .line 130
    .line 131
    :goto_d
    and-int/lit16 v1, v1, 0x4000

    .line 132
    .line 133
    if-eqz v1, :cond_e

    .line 134
    .line 135
    iget v1, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 136
    .line 137
    move/from16 p16, v1

    .line 138
    .line 139
    :goto_e
    move-object/from16 p1, v0

    .line 140
    .line 141
    move/from16 p2, v2

    .line 142
    .line 143
    move-object/from16 p3, v3

    .line 144
    .line 145
    move-object/from16 p4, v4

    .line 146
    .line 147
    move/from16 p5, v5

    .line 148
    .line 149
    move/from16 p6, v6

    .line 150
    .line 151
    move/from16 p7, v7

    .line 152
    .line 153
    move/from16 p8, v8

    .line 154
    .line 155
    move/from16 p9, v9

    .line 156
    .line 157
    move/from16 p10, v10

    .line 158
    .line 159
    move/from16 p11, v11

    .line 160
    .line 161
    move/from16 p12, v12

    .line 162
    .line 163
    move-object/from16 p13, v13

    .line 164
    .line 165
    move/from16 p14, v14

    .line 166
    .line 167
    move/from16 p15, v15

    .line 168
    .line 169
    goto :goto_f

    .line 170
    :cond_e
    move/from16 p16, p15

    .line 171
    .line 172
    goto :goto_e

    .line 173
    :goto_f
    invoke-virtual/range {p1 .. p16}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->copy(FLjava/lang/String;Ljava/lang/String;IFFFIFFILjava/lang/String;FFF)Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    return-object v0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final component10()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final component11()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component12()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component13()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final component14()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 2
    .line 3
    return p0
.end method

.method public final component15()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final component6()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final component7()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component8()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component9()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FLjava/lang/String;Ljava/lang/String;IFFFIFFILjava/lang/String;FFF)Lcom/swmansion/enriched/markdown/styles/ListStyle;
    .locals 16

    .line 1
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p12 .. p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 11
    .line 12
    move/from16 v1, p1

    .line 13
    .line 14
    move-object/from16 v2, p2

    .line 15
    .line 16
    move-object/from16 v3, p3

    .line 17
    .line 18
    move/from16 v4, p4

    .line 19
    .line 20
    move/from16 v5, p5

    .line 21
    .line 22
    move/from16 v6, p6

    .line 23
    .line 24
    move/from16 v7, p7

    .line 25
    .line 26
    move/from16 v8, p8

    .line 27
    .line 28
    move/from16 v9, p9

    .line 29
    .line 30
    move/from16 v10, p10

    .line 31
    .line 32
    move/from16 v11, p11

    .line 33
    .line 34
    move-object/from16 v12, p12

    .line 35
    .line 36
    move/from16 v13, p13

    .line 37
    .line 38
    move/from16 v14, p14

    .line 39
    .line 40
    move/from16 v15, p15

    .line 41
    .line 42
    invoke-direct/range {v0 .. v15}, Lcom/swmansion/enriched/markdown/styles/ListStyle;-><init>(FLjava/lang/String;Ljava/lang/String;IFFFIFFILjava/lang/String;FFF)V

    .line 43
    .line 44
    .line 45
    return-object v0
.end method

.method public final effectiveMarkerWidth(F)F
    .locals 1

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 2
    .line 3
    cmpg-float v0, p1, p0

    .line 4
    .line 5
    if-gez v0, :cond_0

    .line 6
    .line 7
    return p0

    .line 8
    :cond_0
    return p1
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 47
    .line 48
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 49
    .line 50
    if-eq v1, v3, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 54
    .line 55
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 56
    .line 57
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-eqz v1, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 65
    .line 66
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 67
    .line 68
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-eqz v1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 76
    .line 77
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 78
    .line 79
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 80
    .line 81
    .line 82
    move-result v1

    .line 83
    if-eqz v1, :cond_8

    .line 84
    .line 85
    return v2

    .line 86
    :cond_8
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 87
    .line 88
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 89
    .line 90
    if-eq v1, v3, :cond_9

    .line 91
    .line 92
    return v2

    .line 93
    :cond_9
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 94
    .line 95
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 96
    .line 97
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 98
    .line 99
    .line 100
    move-result v1

    .line 101
    if-eqz v1, :cond_a

    .line 102
    .line 103
    return v2

    .line 104
    :cond_a
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 105
    .line 106
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 107
    .line 108
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 109
    .line 110
    .line 111
    move-result v1

    .line 112
    if-eqz v1, :cond_b

    .line 113
    .line 114
    return v2

    .line 115
    :cond_b
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 116
    .line 117
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 118
    .line 119
    if-eq v1, v3, :cond_c

    .line 120
    .line 121
    return v2

    .line 122
    :cond_c
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 123
    .line 124
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 125
    .line 126
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    move-result v1

    .line 130
    if-nez v1, :cond_d

    .line 131
    .line 132
    return v2

    .line 133
    :cond_d
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 134
    .line 135
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 136
    .line 137
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 138
    .line 139
    .line 140
    move-result v1

    .line 141
    if-eqz v1, :cond_e

    .line 142
    .line 143
    return v2

    .line 144
    :cond_e
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 145
    .line 146
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 147
    .line 148
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 149
    .line 150
    .line 151
    move-result v1

    .line 152
    if-eqz v1, :cond_f

    .line 153
    .line 154
    return v2

    .line 155
    :cond_f
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 156
    .line 157
    iget p1, p1, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 158
    .line 159
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 160
    .line 161
    .line 162
    move-result p0

    .line 163
    if-eqz p0, :cond_10

    .line 164
    .line 165
    return v2

    .line 166
    :cond_10
    return v0
.end method

.method public final getBulletColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBulletSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 2
    .line 3
    return p0
.end method

.method public getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public getFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public getFontWeight()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getGapWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getItemSpacing()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 2
    .line 3
    return p0
.end method

.method public getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarginLeft()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarkerColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMarkerFontWeight()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMarkerMinWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Float;->hashCode(F)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 47
    .line 48
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 53
    .line 54
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 59
    .line 60
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 65
    .line 66
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 71
    .line 72
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 77
    .line 78
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 83
    .line 84
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 89
    .line 90
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 91
    .line 92
    .line 93
    move-result p0

    .line 94
    add-int/2addr p0, v0

    .line 95
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget v1, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontSize:F

    .line 4
    .line 5
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontFamily:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->fontWeight:Ljava/lang/String;

    .line 8
    .line 9
    iget v4, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->color:I

    .line 10
    .line 11
    iget v5, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginTop:F

    .line 12
    .line 13
    iget v6, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginBottom:F

    .line 14
    .line 15
    iget v7, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->lineHeight:F

    .line 16
    .line 17
    iget v8, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletColor:I

    .line 18
    .line 19
    iget v9, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->bulletSize:F

    .line 20
    .line 21
    iget v10, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerMinWidth:F

    .line 22
    .line 23
    iget v11, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerColor:I

    .line 24
    .line 25
    iget-object v12, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->markerFontWeight:Ljava/lang/String;

    .line 26
    .line 27
    iget v13, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->gapWidth:F

    .line 28
    .line 29
    iget v14, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->marginLeft:F

    .line 30
    .line 31
    iget v0, v0, Lcom/swmansion/enriched/markdown/styles/ListStyle;->itemSpacing:F

    .line 32
    .line 33
    new-instance v15, Ljava/lang/StringBuilder;

    .line 34
    .line 35
    move/from16 p0, v0

    .line 36
    .line 37
    const-string v0, "ListStyle(fontSize="

    .line 38
    .line 39
    invoke-direct {v15, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v15, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", fontFamily="

    .line 46
    .line 47
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v15, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v0, ", fontWeight="

    .line 54
    .line 55
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v15, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string v0, ", color="

    .line 62
    .line 63
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v15, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string v0, ", marginTop="

    .line 70
    .line 71
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    const-string v0, ", marginBottom="

    .line 75
    .line 76
    const-string v1, ", lineHeight="

    .line 77
    .line 78
    invoke-static {v15, v5, v0, v6, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 79
    .line 80
    .line 81
    invoke-virtual {v15, v7}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    const-string v0, ", bulletColor="

    .line 85
    .line 86
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    invoke-virtual {v15, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    const-string v0, ", bulletSize="

    .line 93
    .line 94
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    const-string v0, ", markerMinWidth="

    .line 98
    .line 99
    const-string v1, ", markerColor="

    .line 100
    .line 101
    invoke-static {v15, v9, v0, v10, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v15, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    const-string v0, ", markerFontWeight="

    .line 108
    .line 109
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    invoke-virtual {v15, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    const-string v0, ", gapWidth="

    .line 116
    .line 117
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    const-string v0, ", marginLeft="

    .line 121
    .line 122
    const-string v1, ", itemSpacing="

    .line 123
    .line 124
    invoke-static {v15, v13, v0, v14, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 125
    .line 126
    .line 127
    move/from16 v0, p0

    .line 128
    .line 129
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 130
    .line 131
    .line 132
    const-string v0, ")"

    .line 133
    .line 134
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 135
    .line 136
    .line 137
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    return-object v0
.end method

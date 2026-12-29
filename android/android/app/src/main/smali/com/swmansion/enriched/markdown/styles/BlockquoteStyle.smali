.class public final Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;


# instance fields
.field private final admonitions:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;",
            ">;"
        }
    .end annotation
.end field

.field private final backgroundColor:Ljava/lang/Integer;

.field private final borderColor:I

.field private final borderRadius:F

.field private final borderWidth:F

.field private final color:I

.field private final fontFamily:Ljava/lang/String;

.field private final fontSize:F

.field private final fontWeight:Ljava/lang/String;

.field private final gapWidth:F

.field private final lineHeight:F

.field private final marginBottom:F

.field private final marginTop:F

.field private final padding:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(FLjava/lang/String;Ljava/lang/String;IFFFIFFLjava/lang/Integer;FFLjava/util/Map;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(F",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "IFFFIFF",
            "Ljava/lang/Integer;",
            "FF",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

    .line 18
    .line 19
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    .line 20
    .line 21
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

    .line 22
    .line 23
    iput p6, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

    .line 24
    .line 25
    iput p7, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

    .line 26
    .line 27
    iput p8, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    .line 28
    .line 29
    iput p9, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

    .line 30
    .line 31
    iput p10, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

    .line 32
    .line 33
    iput-object p11, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    .line 34
    .line 35
    iput p12, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    .line 36
    .line 37
    iput p13, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    .line 38
    .line 39
    iput-object p14, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    .line 40
    .line 41
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;FLjava/lang/String;Ljava/lang/String;IFFFIFFLjava/lang/Integer;FFLjava/util/Map;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
    .locals 14

    .line 1
    move/from16 v0, p15

    and-int/lit8 v1, v0, 0x1

    if-eqz v1, :cond_0

    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

    goto :goto_0

    :cond_0
    move v1, p1

    :goto_0
    and-int/lit8 v2, v0, 0x2

    if-eqz v2, :cond_1

    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

    goto :goto_1

    :cond_1
    move-object/from16 v2, p2

    :goto_1
    and-int/lit8 v3, v0, 0x4

    if-eqz v3, :cond_2

    iget-object v3, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

    goto :goto_2

    :cond_2
    move-object/from16 v3, p3

    :goto_2
    and-int/lit8 v4, v0, 0x8

    if-eqz v4, :cond_3

    iget v4, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    goto :goto_3

    :cond_3
    move/from16 v4, p4

    :goto_3
    and-int/lit8 v5, v0, 0x10

    if-eqz v5, :cond_4

    iget v5, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

    goto :goto_4

    :cond_4
    move/from16 v5, p5

    :goto_4
    and-int/lit8 v6, v0, 0x20

    if-eqz v6, :cond_5

    iget v6, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

    goto :goto_5

    :cond_5
    move/from16 v6, p6

    :goto_5
    and-int/lit8 v7, v0, 0x40

    if-eqz v7, :cond_6

    iget v7, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

    goto :goto_6

    :cond_6
    move/from16 v7, p7

    :goto_6
    and-int/lit16 v8, v0, 0x80

    if-eqz v8, :cond_7

    iget v8, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    goto :goto_7

    :cond_7
    move/from16 v8, p8

    :goto_7
    and-int/lit16 v9, v0, 0x100

    if-eqz v9, :cond_8

    iget v9, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

    goto :goto_8

    :cond_8
    move/from16 v9, p9

    :goto_8
    and-int/lit16 v10, v0, 0x200

    if-eqz v10, :cond_9

    iget v10, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

    goto :goto_9

    :cond_9
    move/from16 v10, p10

    :goto_9
    and-int/lit16 v11, v0, 0x400

    if-eqz v11, :cond_a

    iget-object v11, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    goto :goto_a

    :cond_a
    move-object/from16 v11, p11

    :goto_a
    and-int/lit16 v12, v0, 0x800

    if-eqz v12, :cond_b

    iget v12, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    goto :goto_b

    :cond_b
    move/from16 v12, p12

    :goto_b
    and-int/lit16 v13, v0, 0x1000

    if-eqz v13, :cond_c

    iget v13, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    goto :goto_c

    :cond_c
    move/from16 v13, p13

    :goto_c
    and-int/lit16 v0, v0, 0x2000

    if-eqz v0, :cond_d

    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    move-object/from16 p15, v0

    :goto_d
    move-object p1, p0

    move/from16 p2, v1

    move-object/from16 p3, v2

    move-object/from16 p4, v3

    move/from16 p5, v4

    move/from16 p6, v5

    move/from16 p7, v6

    move/from16 p8, v7

    move/from16 p9, v8

    move/from16 p10, v9

    move/from16 p11, v10

    move-object/from16 p12, v11

    move/from16 p13, v12

    move/from16 p14, v13

    goto :goto_e

    :cond_d
    move-object/from16 p15, p14

    goto :goto_d

    :goto_e
    invoke-virtual/range {p1 .. p15}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->copy(FLjava/lang/String;Ljava/lang/String;IFFFIFFLjava/lang/Integer;FFLjava/util/Map;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    move-result-object p0

    return-object p0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final component10()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final component11()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component12()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final component13()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    .line 2
    .line 3
    return p0
.end method

.method public final component14()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final component6()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final component7()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component8()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component9()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FLjava/lang/String;Ljava/lang/String;IFFFIFFLjava/lang/Integer;FFLjava/util/Map;)Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(F",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "IFFFIFF",
            "Ljava/lang/Integer;",
            "FF",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;",
            ">;)",
            "Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;"
        }
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p14}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;-><init>(FLjava/lang/String;Ljava/lang/String;IFFFIFFLjava/lang/Integer;FFLjava/util/Map;)V

    .line 13
    .line 14
    .line 15
    return-object p0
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    .line 47
    .line 48
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    .line 49
    .line 50
    if-eq v1, v3, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

    .line 54
    .line 55
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

    .line 65
    .line 66
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

    .line 76
    .line 77
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    .line 87
    .line 88
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    .line 89
    .line 90
    if-eq v1, v3, :cond_9

    .line 91
    .line 92
    return v2

    .line 93
    :cond_9
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

    .line 94
    .line 95
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

    .line 105
    .line 106
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    .line 116
    .line 117
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    .line 118
    .line 119
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 120
    .line 121
    .line 122
    move-result v1

    .line 123
    if-nez v1, :cond_c

    .line 124
    .line 125
    return v2

    .line 126
    :cond_c
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    .line 127
    .line 128
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    .line 129
    .line 130
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 131
    .line 132
    .line 133
    move-result v1

    .line 134
    if-eqz v1, :cond_d

    .line 135
    .line 136
    return v2

    .line 137
    :cond_d
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    .line 138
    .line 139
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    .line 140
    .line 141
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 142
    .line 143
    .line 144
    move-result v1

    .line 145
    if-eqz v1, :cond_e

    .line 146
    .line 147
    return v2

    .line 148
    :cond_e
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    .line 149
    .line 150
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    .line 151
    .line 152
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    move-result p0

    .line 156
    if-nez p0, :cond_f

    .line 157
    .line 158
    return v2

    .line 159
    :cond_f
    return v0
.end method

.method public final getAdmonitions()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBackgroundColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public getFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public getFontWeight()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getGapWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final getPadding()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    .line 47
    .line 48
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

    .line 53
    .line 54
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

    .line 59
    .line 60
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    .line 65
    .line 66
    if-nez v2, :cond_0

    .line 67
    .line 68
    const/4 v2, 0x0

    .line 69
    goto :goto_0

    .line 70
    :cond_0
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 71
    .line 72
    .line 73
    move-result v2

    .line 74
    :goto_0
    add-int/2addr v0, v2

    .line 75
    mul-int/2addr v0, v1

    .line 76
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    .line 77
    .line 78
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    .line 83
    .line 84
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    .line 89
    .line 90
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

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
    .locals 15

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontSize:F

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontFamily:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->fontWeight:Ljava/lang/String;

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->color:I

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginTop:F

    .line 10
    .line 11
    iget v5, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->marginBottom:F

    .line 12
    .line 13
    iget v6, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->lineHeight:F

    .line 14
    .line 15
    iget v7, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderColor:I

    .line 16
    .line 17
    iget v8, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderWidth:F

    .line 18
    .line 19
    iget v9, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->gapWidth:F

    .line 20
    .line 21
    iget-object v10, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->backgroundColor:Ljava/lang/Integer;

    .line 22
    .line 23
    iget v11, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->borderRadius:F

    .line 24
    .line 25
    iget v12, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->padding:F

    .line 26
    .line 27
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->admonitions:Ljava/util/Map;

    .line 28
    .line 29
    new-instance v13, Ljava/lang/StringBuilder;

    .line 30
    .line 31
    const-string v14, "BlockquoteStyle(fontSize="

    .line 32
    .line 33
    invoke-direct {v13, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", fontFamily="

    .line 40
    .line 41
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v13, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, ", fontWeight="

    .line 48
    .line 49
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v13, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string v0, ", color="

    .line 56
    .line 57
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v13, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v0, ", marginTop="

    .line 64
    .line 65
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    const-string v0, ", marginBottom="

    .line 69
    .line 70
    const-string v1, ", lineHeight="

    .line 71
    .line 72
    invoke-static {v13, v4, v0, v5, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v13, v6}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    const-string v0, ", borderColor="

    .line 79
    .line 80
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {v13, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const-string v0, ", borderWidth="

    .line 87
    .line 88
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    const-string v0, ", gapWidth="

    .line 92
    .line 93
    const-string v1, ", backgroundColor="

    .line 94
    .line 95
    invoke-static {v13, v8, v0, v9, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v13, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    const-string v0, ", borderRadius="

    .line 102
    .line 103
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v13, v11}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    const-string v0, ", padding="

    .line 110
    .line 111
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    invoke-virtual {v13, v12}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    const-string v0, ", admonitions="

    .line 118
    .line 119
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 120
    .line 121
    .line 122
    invoke-virtual {v13, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    const-string p0, ")"

    .line 126
    .line 127
    invoke-virtual {v13, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    return-object p0
.end method

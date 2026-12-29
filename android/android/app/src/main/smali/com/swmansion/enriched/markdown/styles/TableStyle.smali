.class public final Lcom/swmansion/enriched/markdown/styles/TableStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;


# instance fields
.field private final align:Ljava/lang/String;

.field private final borderColor:I

.field private final borderRadius:F

.field private final borderWidth:F

.field private final cellPaddingHorizontal:F

.field private final cellPaddingVertical:F

.field private final color:I

.field private final fontFamily:Ljava/lang/String;

.field private final fontSize:F

.field private final fontWeight:Ljava/lang/String;

.field private final headerBackgroundColor:I

.field private final headerFontFamily:Ljava/lang/String;

.field private final headerTextColor:I

.field private final horizontalOverflow:F

.field private final lineHeight:F

.field private final marginBottom:F

.field private final marginTop:F

.field private final rowEvenBackgroundColor:I

.field private final rowOddBackgroundColor:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/TableStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(FLjava/lang/String;Ljava/lang/String;IFFFLjava/lang/String;IIIIIFFFFFLjava/lang/String;)V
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
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p19 .. p19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

    .line 17
    .line 18
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

    .line 21
    .line 22
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    .line 23
    .line 24
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

    .line 25
    .line 26
    iput p6, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

    .line 27
    .line 28
    iput p7, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

    .line 29
    .line 30
    iput-object p8, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    .line 31
    .line 32
    iput p9, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    .line 33
    .line 34
    iput p10, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    .line 35
    .line 36
    iput p11, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    .line 37
    .line 38
    iput p12, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    .line 39
    .line 40
    iput p13, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    .line 41
    .line 42
    iput p14, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    .line 43
    .line 44
    iput p15, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    .line 45
    .line 46
    move/from16 p1, p16

    .line 47
    .line 48
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    .line 49
    .line 50
    move/from16 p1, p17

    .line 51
    .line 52
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    .line 53
    .line 54
    move/from16 p1, p18

    .line 55
    .line 56
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    .line 57
    .line 58
    move-object/from16 p1, p19

    .line 59
    .line 60
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    .line 61
    .line 62
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/TableStyle;FLjava/lang/String;Ljava/lang/String;IFFFLjava/lang/String;IIIIIFFFFFLjava/lang/String;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/TableStyle;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    move/from16 v1, p20

    and-int/lit8 v2, v1, 0x1

    if-eqz v2, :cond_0

    iget v2, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

    goto :goto_0

    :cond_0
    move/from16 v2, p1

    :goto_0
    and-int/lit8 v3, v1, 0x2

    if-eqz v3, :cond_1

    iget-object v3, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

    goto :goto_1

    :cond_1
    move-object/from16 v3, p2

    :goto_1
    and-int/lit8 v4, v1, 0x4

    if-eqz v4, :cond_2

    iget-object v4, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

    goto :goto_2

    :cond_2
    move-object/from16 v4, p3

    :goto_2
    and-int/lit8 v5, v1, 0x8

    if-eqz v5, :cond_3

    iget v5, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    goto :goto_3

    :cond_3
    move/from16 v5, p4

    :goto_3
    and-int/lit8 v6, v1, 0x10

    if-eqz v6, :cond_4

    iget v6, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

    goto :goto_4

    :cond_4
    move/from16 v6, p5

    :goto_4
    and-int/lit8 v7, v1, 0x20

    if-eqz v7, :cond_5

    iget v7, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

    goto :goto_5

    :cond_5
    move/from16 v7, p6

    :goto_5
    and-int/lit8 v8, v1, 0x40

    if-eqz v8, :cond_6

    iget v8, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

    goto :goto_6

    :cond_6
    move/from16 v8, p7

    :goto_6
    and-int/lit16 v9, v1, 0x80

    if-eqz v9, :cond_7

    iget-object v9, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    goto :goto_7

    :cond_7
    move-object/from16 v9, p8

    :goto_7
    and-int/lit16 v10, v1, 0x100

    if-eqz v10, :cond_8

    iget v10, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    goto :goto_8

    :cond_8
    move/from16 v10, p9

    :goto_8
    and-int/lit16 v11, v1, 0x200

    if-eqz v11, :cond_9

    iget v11, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    goto :goto_9

    :cond_9
    move/from16 v11, p10

    :goto_9
    and-int/lit16 v12, v1, 0x400

    if-eqz v12, :cond_a

    iget v12, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    goto :goto_a

    :cond_a
    move/from16 v12, p11

    :goto_a
    and-int/lit16 v13, v1, 0x800

    if-eqz v13, :cond_b

    iget v13, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    goto :goto_b

    :cond_b
    move/from16 v13, p12

    :goto_b
    and-int/lit16 v14, v1, 0x1000

    if-eqz v14, :cond_c

    iget v14, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    goto :goto_c

    :cond_c
    move/from16 v14, p13

    :goto_c
    and-int/lit16 v15, v1, 0x2000

    if-eqz v15, :cond_d

    iget v15, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    goto :goto_d

    :cond_d
    move/from16 v15, p14

    :goto_d
    move/from16 p1, v2

    and-int/lit16 v2, v1, 0x4000

    if-eqz v2, :cond_e

    iget v2, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    goto :goto_e

    :cond_e
    move/from16 v2, p15

    :goto_e
    const v16, 0x8000

    and-int v16, v1, v16

    if-eqz v16, :cond_f

    iget v1, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    goto :goto_f

    :cond_f
    move/from16 v1, p16

    :goto_f
    const/high16 v16, 0x10000

    and-int v16, p20, v16

    move/from16 p2, v1

    if-eqz v16, :cond_10

    iget v1, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    goto :goto_10

    :cond_10
    move/from16 v1, p17

    :goto_10
    const/high16 v16, 0x20000

    and-int v16, p20, v16

    move/from16 p3, v1

    if-eqz v16, :cond_11

    iget v1, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    goto :goto_11

    :cond_11
    move/from16 v1, p18

    :goto_11
    const/high16 v16, 0x40000

    and-int v16, p20, v16

    if-eqz v16, :cond_12

    move/from16 p4, v1

    iget-object v1, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    move/from16 p19, p4

    move-object/from16 p20, v1

    :goto_12
    move/from16 p17, p2

    move/from16 p18, p3

    move/from16 p16, v2

    move-object/from16 p3, v3

    move-object/from16 p4, v4

    move/from16 p5, v5

    move/from16 p6, v6

    move/from16 p7, v7

    move/from16 p8, v8

    move-object/from16 p9, v9

    move/from16 p10, v10

    move/from16 p11, v11

    move/from16 p12, v12

    move/from16 p13, v13

    move/from16 p14, v14

    move/from16 p15, v15

    move/from16 p2, p1

    move-object/from16 p1, v0

    goto :goto_13

    :cond_12
    move-object/from16 p20, p19

    move/from16 p19, v1

    goto :goto_12

    :goto_13
    invoke-virtual/range {p1 .. p20}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->copy(FLjava/lang/String;Ljava/lang/String;IFFFLjava/lang/String;IIIIIFFFFFLjava/lang/String;)Lcom/swmansion/enriched/markdown/styles/TableStyle;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public final component1()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final component10()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component11()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component12()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component13()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component14()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final component15()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final component16()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    .line 2
    .line 3
    return p0
.end method

.method public final component17()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    .line 2
    .line 3
    return p0
.end method

.method public final component18()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    .line 2
    .line 3
    return p0
.end method

.method public final component19()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final component6()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final component7()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component8()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(FLjava/lang/String;Ljava/lang/String;IFFFLjava/lang/String;IIIIIFFFFFLjava/lang/String;)Lcom/swmansion/enriched/markdown/styles/TableStyle;
    .locals 20

    .line 1
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p19 .. p19}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 14
    .line 15
    move/from16 v1, p1

    .line 16
    .line 17
    move-object/from16 v2, p2

    .line 18
    .line 19
    move-object/from16 v3, p3

    .line 20
    .line 21
    move/from16 v4, p4

    .line 22
    .line 23
    move/from16 v5, p5

    .line 24
    .line 25
    move/from16 v6, p6

    .line 26
    .line 27
    move/from16 v7, p7

    .line 28
    .line 29
    move-object/from16 v8, p8

    .line 30
    .line 31
    move/from16 v9, p9

    .line 32
    .line 33
    move/from16 v10, p10

    .line 34
    .line 35
    move/from16 v11, p11

    .line 36
    .line 37
    move/from16 v12, p12

    .line 38
    .line 39
    move/from16 v13, p13

    .line 40
    .line 41
    move/from16 v14, p14

    .line 42
    .line 43
    move/from16 v15, p15

    .line 44
    .line 45
    move/from16 v16, p16

    .line 46
    .line 47
    move/from16 v17, p17

    .line 48
    .line 49
    move/from16 v18, p18

    .line 50
    .line 51
    move-object/from16 v19, p19

    .line 52
    .line 53
    invoke-direct/range {v0 .. v19}, Lcom/swmansion/enriched/markdown/styles/TableStyle;-><init>(FLjava/lang/String;Ljava/lang/String;IFFFLjava/lang/String;IIIIIFFFFFLjava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-object v0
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    .line 47
    .line 48
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    .line 49
    .line 50
    if-eq v1, v3, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

    .line 54
    .line 55
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

    .line 65
    .line 66
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

    .line 76
    .line 77
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    .line 87
    .line 88
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    .line 89
    .line 90
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result v1

    .line 94
    if-nez v1, :cond_9

    .line 95
    .line 96
    return v2

    .line 97
    :cond_9
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    .line 98
    .line 99
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    .line 100
    .line 101
    if-eq v1, v3, :cond_a

    .line 102
    .line 103
    return v2

    .line 104
    :cond_a
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    .line 105
    .line 106
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    .line 107
    .line 108
    if-eq v1, v3, :cond_b

    .line 109
    .line 110
    return v2

    .line 111
    :cond_b
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    .line 112
    .line 113
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    .line 114
    .line 115
    if-eq v1, v3, :cond_c

    .line 116
    .line 117
    return v2

    .line 118
    :cond_c
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    .line 119
    .line 120
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    .line 121
    .line 122
    if-eq v1, v3, :cond_d

    .line 123
    .line 124
    return v2

    .line 125
    :cond_d
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    .line 126
    .line 127
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    .line 128
    .line 129
    if-eq v1, v3, :cond_e

    .line 130
    .line 131
    return v2

    .line 132
    :cond_e
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    .line 133
    .line 134
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    .line 135
    .line 136
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 137
    .line 138
    .line 139
    move-result v1

    .line 140
    if-eqz v1, :cond_f

    .line 141
    .line 142
    return v2

    .line 143
    :cond_f
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    .line 144
    .line 145
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    .line 146
    .line 147
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 148
    .line 149
    .line 150
    move-result v1

    .line 151
    if-eqz v1, :cond_10

    .line 152
    .line 153
    return v2

    .line 154
    :cond_10
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    .line 155
    .line 156
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    .line 157
    .line 158
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 159
    .line 160
    .line 161
    move-result v1

    .line 162
    if-eqz v1, :cond_11

    .line 163
    .line 164
    return v2

    .line 165
    :cond_11
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    .line 166
    .line 167
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    .line 168
    .line 169
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 170
    .line 171
    .line 172
    move-result v1

    .line 173
    if-eqz v1, :cond_12

    .line 174
    .line 175
    return v2

    .line 176
    :cond_12
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    .line 177
    .line 178
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    .line 179
    .line 180
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 181
    .line 182
    .line 183
    move-result v1

    .line 184
    if-eqz v1, :cond_13

    .line 185
    .line 186
    return v2

    .line 187
    :cond_13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    .line 188
    .line 189
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    .line 190
    .line 191
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    move-result p0

    .line 195
    if-nez p0, :cond_14

    .line 196
    .line 197
    return v2

    .line 198
    :cond_14
    return v0
.end method

.method public final getAlign()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBorderColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getCellPaddingHorizontal()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    .line 2
    .line 3
    return p0
.end method

.method public final getCellPaddingVertical()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    .line 2
    .line 3
    return p0
.end method

.method public getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public getFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public getFontWeight()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeaderBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getHeaderFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeaderTextColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getHorizontalOverflow()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    .line 2
    .line 3
    return p0
.end method

.method public getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarginTop()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRowEvenBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getRowOddBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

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
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

    .line 41
    .line 42
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    .line 53
    .line 54
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    .line 59
    .line 60
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    .line 65
    .line 66
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    .line 71
    .line 72
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    .line 77
    .line 78
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    .line 83
    .line 84
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    .line 89
    .line 90
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    .line 95
    .line 96
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    .line 101
    .line 102
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    .line 107
    .line 108
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 109
    .line 110
    .line 111
    move-result v0

    .line 112
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    .line 113
    .line 114
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 115
    .line 116
    .line 117
    move-result p0

    .line 118
    add-int/2addr p0, v0

    .line 119
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget v1, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontSize:F

    .line 4
    .line 5
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontFamily:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->fontWeight:Ljava/lang/String;

    .line 8
    .line 9
    iget v4, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->color:I

    .line 10
    .line 11
    iget v5, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginTop:F

    .line 12
    .line 13
    iget v6, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->marginBottom:F

    .line 14
    .line 15
    iget v7, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->lineHeight:F

    .line 16
    .line 17
    iget-object v8, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerFontFamily:Ljava/lang/String;

    .line 18
    .line 19
    iget v9, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerBackgroundColor:I

    .line 20
    .line 21
    iget v10, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->headerTextColor:I

    .line 22
    .line 23
    iget v11, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowEvenBackgroundColor:I

    .line 24
    .line 25
    iget v12, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->rowOddBackgroundColor:I

    .line 26
    .line 27
    iget v13, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderColor:I

    .line 28
    .line 29
    iget v14, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderWidth:F

    .line 30
    .line 31
    iget v15, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->borderRadius:F

    .line 32
    .line 33
    move/from16 v16, v15

    .line 34
    .line 35
    iget v15, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingHorizontal:F

    .line 36
    .line 37
    move/from16 v17, v15

    .line 38
    .line 39
    iget v15, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->cellPaddingVertical:F

    .line 40
    .line 41
    move/from16 v18, v15

    .line 42
    .line 43
    iget v15, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->horizontalOverflow:F

    .line 44
    .line 45
    iget-object v0, v0, Lcom/swmansion/enriched/markdown/styles/TableStyle;->align:Ljava/lang/String;

    .line 46
    .line 47
    move-object/from16 p0, v0

    .line 48
    .line 49
    new-instance v0, Ljava/lang/StringBuilder;

    .line 50
    .line 51
    move/from16 v19, v15

    .line 52
    .line 53
    const-string v15, "TableStyle(fontSize="

    .line 54
    .line 55
    invoke-direct {v0, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string v1, ", fontFamily="

    .line 62
    .line 63
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string v1, ", fontWeight="

    .line 70
    .line 71
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    const-string v1, ", color="

    .line 78
    .line 79
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    const-string v1, ", marginTop="

    .line 86
    .line 87
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    const-string v1, ", marginBottom="

    .line 91
    .line 92
    const-string v2, ", lineHeight="

    .line 93
    .line 94
    invoke-static {v0, v5, v1, v6, v2}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    const-string v1, ", headerFontFamily="

    .line 101
    .line 102
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    const-string v1, ", headerBackgroundColor="

    .line 109
    .line 110
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    const-string v1, ", headerTextColor="

    .line 114
    .line 115
    const-string v2, ", rowEvenBackgroundColor="

    .line 116
    .line 117
    invoke-static {v0, v9, v1, v10, v2}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 118
    .line 119
    .line 120
    const-string v1, ", rowOddBackgroundColor="

    .line 121
    .line 122
    const-string v2, ", borderColor="

    .line 123
    .line 124
    invoke-static {v0, v11, v1, v12, v2}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 125
    .line 126
    .line 127
    invoke-virtual {v0, v13}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    const-string v1, ", borderWidth="

    .line 131
    .line 132
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0, v14}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    const-string v1, ", borderRadius="

    .line 139
    .line 140
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 141
    .line 142
    .line 143
    const-string v1, ", cellPaddingHorizontal="

    .line 144
    .line 145
    const-string v2, ", cellPaddingVertical="

    .line 146
    .line 147
    move/from16 v3, v16

    .line 148
    .line 149
    move/from16 v4, v17

    .line 150
    .line 151
    invoke-static {v0, v3, v1, v4, v2}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 152
    .line 153
    .line 154
    const-string v1, ", horizontalOverflow="

    .line 155
    .line 156
    const-string v2, ", align="

    .line 157
    .line 158
    move/from16 v3, v18

    .line 159
    .line 160
    move/from16 v4, v19

    .line 161
    .line 162
    invoke-static {v0, v3, v1, v4, v2}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 163
    .line 164
    .line 165
    const-string v1, ")"

    .line 166
    .line 167
    move-object/from16 v2, p0

    .line 168
    .line 169
    invoke-static {v0, v2, v1}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object v0

    .line 173
    return-object v0
.end method

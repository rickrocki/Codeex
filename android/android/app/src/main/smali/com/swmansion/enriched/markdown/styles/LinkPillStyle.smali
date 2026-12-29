.class public final Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;


# instance fields
.field private final borderColor:I

.field private final borderRadius:F

.field private final borderWidth:F

.field private final content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

.field private final iconTint:Landroid/graphics/ColorFilter;

.field private final lineHeight:F

.field private final maxWidth:F

.field private final paddingHorizontal:F

.field private final paddingVertical:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->Companion:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 11

    .line 87
    const/16 v9, 0xff

    const/4 v10, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    const/4 v7, 0x0

    const/4 v8, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v10}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;-><init>(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIFILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIF)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 78
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 79
    iput p2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 80
    iput p3, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 81
    iput p4, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 82
    iput p5, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 83
    iput p6, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 84
    iput p7, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 85
    iput p8, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 86
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->getIconTintColor()Ljava/lang/Integer;

    move-result-object p1

    if-eqz p1, :cond_0

    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    move-result p1

    new-instance p2, Landroid/graphics/PorterDuffColorFilter;

    sget-object p3, Landroid/graphics/PorterDuff$Mode;->SRC_IN:Landroid/graphics/PorterDuff$Mode;

    invoke-direct {p2, p1, p3}, Landroid/graphics/PorterDuffColorFilter;-><init>(ILandroid/graphics/PorterDuff$Mode;)V

    goto :goto_0

    :cond_0
    const/4 p2, 0x0

    :goto_0
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->iconTint:Landroid/graphics/ColorFilter;

    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIFILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 8

    .line 1
    move/from16 v0, p9

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x1

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    new-instance v2, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 8
    .line 9
    const/4 v6, 0x7

    .line 10
    const/4 v7, 0x0

    .line 11
    const/4 v3, 0x0

    .line 12
    const/4 v4, 0x0

    .line 13
    const/4 v5, 0x0

    .line 14
    invoke-direct/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 15
    .line 16
    .line 17
    move-object p1, v2

    .line 18
    :cond_0
    and-int/lit8 v1, v0, 0x2

    .line 19
    .line 20
    if-eqz v1, :cond_1

    .line 21
    .line 22
    const/high16 p2, 0x41000000    # 8.0f

    .line 23
    .line 24
    :cond_1
    and-int/lit8 v1, v0, 0x4

    .line 25
    .line 26
    if-eqz v1, :cond_2

    .line 27
    .line 28
    const/high16 p3, 0x40c00000    # 6.0f

    .line 29
    .line 30
    :cond_2
    and-int/lit8 v1, v0, 0x8

    .line 31
    .line 32
    if-eqz v1, :cond_3

    .line 33
    .line 34
    const/high16 p4, 0x40000000    # 2.0f

    .line 35
    .line 36
    :cond_3
    and-int/lit8 v1, v0, 0x10

    .line 37
    .line 38
    const/4 v2, 0x0

    .line 39
    if-eqz v1, :cond_4

    .line 40
    .line 41
    move p5, v2

    .line 42
    :cond_4
    and-int/lit8 v1, v0, 0x20

    .line 43
    .line 44
    if-eqz v1, :cond_5

    .line 45
    .line 46
    move p6, v2

    .line 47
    :cond_5
    and-int/lit8 v1, v0, 0x40

    .line 48
    .line 49
    if-eqz v1, :cond_6

    .line 50
    .line 51
    const/4 v1, 0x0

    .line 52
    goto :goto_0

    .line 53
    :cond_6
    move v1, p7

    .line 54
    :goto_0
    and-int/lit16 v0, v0, 0x80

    .line 55
    .line 56
    if-eqz v0, :cond_7

    .line 57
    .line 58
    move/from16 p9, v2

    .line 59
    .line 60
    :goto_1
    move p7, p6

    .line 61
    move/from16 p8, v1

    .line 62
    .line 63
    move p6, p5

    .line 64
    move p5, p4

    .line 65
    move p4, p3

    .line 66
    move p3, p2

    .line 67
    move-object p2, p1

    .line 68
    move-object p1, p0

    .line 69
    goto :goto_2

    .line 70
    :cond_7
    move/from16 p9, p8

    .line 71
    .line 72
    goto :goto_1

    .line 73
    :goto_2
    invoke-direct/range {p1 .. p9}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;-><init>(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIF)V

    .line 74
    .line 75
    .line 76
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIFILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;
    .locals 0

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    if-eqz p10, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    iget p5, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p9, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget p6, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p10, p9, 0x40

    .line 38
    .line 39
    if-eqz p10, :cond_6

    .line 40
    .line 41
    iget p7, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p9, p9, 0x80

    .line 44
    .line 45
    if-eqz p9, :cond_7

    .line 46
    .line 47
    iget p8, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 48
    .line 49
    :cond_7
    move p9, p7

    .line 50
    move p10, p8

    .line 51
    move p7, p5

    .line 52
    move p8, p6

    .line 53
    move p5, p3

    .line 54
    move p6, p4

    .line 55
    move-object p3, p1

    .line 56
    move p4, p2

    .line 57
    move-object p2, p0

    .line 58
    invoke-virtual/range {p2 .. p10}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->copy(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIF)Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/swmansion/enriched/markdown/styles/LinkPillContent;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final component3()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 2
    .line 3
    return p0
.end method

.method public final component5()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final component6()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final component7()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component8()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIF)Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p8}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;-><init>(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIF)V

    .line 7
    .line 8
    .line 9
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 27
    .line 28
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-eqz v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 36
    .line 37
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 38
    .line 39
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 47
    .line 48
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 49
    .line 50
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-eqz v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 58
    .line 59
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 60
    .line 61
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eqz v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 69
    .line 70
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 71
    .line 72
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-eqz v1, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 80
    .line 81
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 82
    .line 83
    if-eq v1, v3, :cond_8

    .line 84
    .line 85
    return v2

    .line 86
    :cond_8
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 87
    .line 88
    iget p1, p1, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 89
    .line 90
    invoke-static {p0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 91
    .line 92
    .line 93
    move-result p0

    .line 94
    if-eqz p0, :cond_9

    .line 95
    .line 96
    return v2

    .line 97
    :cond_9
    return v0
.end method

.method public final getBorderColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getBorderWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getContent()Lcom/swmansion/enriched/markdown/styles/LinkPillContent;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getIconTint()Landroid/graphics/ColorFilter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->iconTint:Landroid/graphics/ColorFilter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getPaddingHorizontal()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 2
    .line 3
    return p0
.end method

.method public final getPaddingVertical()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->hashCode()I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 23
    .line 24
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 29
    .line 30
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 41
    .line 42
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 47
    .line 48
    invoke-static {p0}, Ljava/lang/Float;->hashCode(F)I

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    add-int/2addr p0, v0

    .line 53
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->content:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderRadius:F

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingHorizontal:F

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->paddingVertical:F

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->lineHeight:F

    .line 10
    .line 11
    iget v5, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderWidth:F

    .line 12
    .line 13
    iget v6, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->borderColor:I

    .line 14
    .line 15
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->maxWidth:F

    .line 16
    .line 17
    new-instance v7, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v8, "LinkPillStyle(content="

    .line 20
    .line 21
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", borderRadius="

    .line 28
    .line 29
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v7, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", paddingHorizontal="

    .line 36
    .line 37
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string v0, ", paddingVertical="

    .line 41
    .line 42
    const-string v1, ", lineHeight="

    .line 43
    .line 44
    invoke-static {v7, v2, v0, v3, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 45
    .line 46
    .line 47
    const-string v0, ", borderWidth="

    .line 48
    .line 49
    const-string v1, ", borderColor="

    .line 50
    .line 51
    invoke-static {v7, v4, v0, v5, v1}, Les2;->t(Ljava/lang/StringBuilder;FLjava/lang/String;FLjava/lang/String;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string v0, ", maxWidth="

    .line 58
    .line 59
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string p0, ")"

    .line 66
    .line 67
    invoke-virtual {v7, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    return-object p0
.end method

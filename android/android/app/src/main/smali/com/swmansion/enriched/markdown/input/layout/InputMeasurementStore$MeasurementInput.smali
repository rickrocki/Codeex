.class final Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "MeasurementInput"
.end annotation


# instance fields
.field private final blockRanges:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;"
        }
    .end annotation
.end field

.field private final formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

.field private final hint:Ljava/lang/String;

.field private final minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

.field private final paint:Landroid/text/TextPaint;

.field private final text:Ljava/lang/CharSequence;

.field private final textAttributes:Lcom/facebook/react/views/text/TextAttributes;


# direct methods
.method public constructor <init>(Ljava/lang/CharSequence;Ljava/lang/String;Lcom/facebook/react/views/text/TextAttributes;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/CharSequence;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/views/text/TextAttributes;",
            "Landroid/text/TextPaint;",
            "Landroid/graphics/Paint$FontMetrics;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;",
            "Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

    .line 17
    .line 18
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

    .line 19
    .line 20
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 23
    .line 24
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 25
    .line 26
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 27
    .line 28
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 29
    .line 30
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;Ljava/lang/CharSequence;Ljava/lang/String;Lcom/facebook/react/views/text/TextAttributes;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p9, p8, 0x10

    .line 26
    .line 27
    if-eqz p9, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p9, p8, 0x20

    .line 32
    .line 33
    if-eqz p9, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p8, p8, 0x40

    .line 38
    .line 39
    if-eqz p8, :cond_6

    .line 40
    .line 41
    iget-object p7, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 42
    .line 43
    :cond_6
    move-object p8, p6

    .line 44
    move-object p9, p7

    .line 45
    move-object p6, p4

    .line 46
    move-object p7, p5

    .line 47
    move-object p4, p2

    .line 48
    move-object p5, p3

    .line 49
    move-object p2, p0

    .line 50
    move-object p3, p1

    .line 51
    invoke-virtual/range {p2 .. p9}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->copy(Ljava/lang/CharSequence;Ljava/lang/String;Lcom/facebook/react/views/text/TextAttributes;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/facebook/react/views/text/TextAttributes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Landroid/text/TextPaint;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Landroid/graphics/Paint$FontMetrics;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/CharSequence;Ljava/lang/String;Lcom/facebook/react/views/text/TextAttributes;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/CharSequence;",
            "Ljava/lang/String;",
            "Lcom/facebook/react/views/text/TextAttributes;",
            "Landroid/text/TextPaint;",
            "Landroid/graphics/Paint$FontMetrics;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;",
            "Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;",
            ")",
            "Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;

    .line 14
    .line 15
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;-><init>(Ljava/lang/CharSequence;Ljava/lang/String;Lcom/facebook/react/views/text/TextAttributes;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)V

    .line 16
    .line 17
    .line 18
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 58
    .line 59
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 60
    .line 61
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-nez v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 69
    .line 70
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 71
    .line 72
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-nez v1, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 80
    .line 81
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 82
    .line 83
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result p0

    .line 87
    if-nez p0, :cond_8

    .line 88
    .line 89
    return v2

    .line 90
    :cond_8
    return v0
.end method

.method public final getBlockRanges()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFormatter()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHint()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMinimumFontMetrics()Landroid/graphics/Paint$FontMetrics;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPaint()Landroid/text/TextPaint;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getText()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextAttributes()Lcom/facebook/react/views/text/TextAttributes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    move v0, v1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    :goto_0
    const/16 v2, 0x1f

    .line 13
    .line 14
    mul-int/2addr v0, v2

    .line 15
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

    .line 16
    .line 17
    if-nez v3, :cond_1

    .line 18
    .line 19
    move v3, v1

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    :goto_1
    add-int/2addr v0, v3

    .line 26
    mul-int/2addr v0, v2

    .line 27
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 28
    .line 29
    invoke-virtual {v3}, Ljava/lang/Object;->hashCode()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    add-int/2addr v3, v0

    .line 34
    mul-int/2addr v3, v2

    .line 35
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 36
    .line 37
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    add-int/2addr v0, v3

    .line 42
    mul-int/2addr v0, v2

    .line 43
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 44
    .line 45
    if-eqz v3, :cond_2

    .line 46
    .line 47
    invoke-virtual {v3}, Landroid/graphics/Paint$FontMetrics;->hashCode()I

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    :cond_2
    add-int/2addr v0, v1

    .line 52
    mul-int/2addr v0, v2

    .line 53
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 54
    .line 55
    invoke-static {v0, v2, v1}, Lc70;->d(IILjava/util/List;)I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 60
    .line 61
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    add-int/2addr p0, v0

    .line 66
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->text:Ljava/lang/CharSequence;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->hint:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->paint:Landroid/text/TextPaint;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->minimumFontMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->blockRanges:Ljava/util/List;

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 14
    .line 15
    new-instance v6, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v7, "MeasurementInput(text="

    .line 18
    .line 19
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", hint="

    .line 26
    .line 27
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v0, ", textAttributes="

    .line 34
    .line 35
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    const-string v0, ", paint="

    .line 42
    .line 43
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string v0, ", minimumFontMetrics="

    .line 50
    .line 51
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string v0, ", blockRanges="

    .line 58
    .line 59
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string v0, ", formatter="

    .line 66
    .line 67
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string p0, ")"

    .line 74
    .line 75
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    return-object p0
.end method

.class public final Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/InlineBackgroundGeometry;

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


# virtual methods
.method public final horizontalOffset(Ljava/lang/CharSequence;IIILandroid/graphics/Paint;I)F
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    if-gt p4, p2, :cond_0

    .line 8
    .line 9
    int-to-float p0, p6

    .line 10
    return p0

    .line 11
    :cond_0
    invoke-interface {p1, p2, p3}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    instance-of p1, p5, Landroid/text/TextPaint;

    .line 16
    .line 17
    if-eqz p1, :cond_1

    .line 18
    .line 19
    move-object p1, p5

    .line 20
    check-cast p1, Landroid/text/TextPaint;

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_1
    const/4 p1, 0x0

    .line 24
    :goto_0
    if-nez p1, :cond_2

    .line 25
    .line 26
    new-instance p1, Landroid/text/TextPaint;

    .line 27
    .line 28
    invoke-direct {p1, p5}, Landroid/text/TextPaint;-><init>(Landroid/graphics/Paint;)V

    .line 29
    .line 30
    .line 31
    :cond_2
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 32
    .line 33
    .line 34
    move-result p3

    .line 35
    const/16 p5, 0x2710

    .line 36
    .line 37
    const/4 p6, 0x0

    .line 38
    invoke-static {p0, p6, p3, p1, p5}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    sub-int/2addr p4, p2

    .line 50
    invoke-virtual {p0, p4}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    return p0
.end method

.method public final leadingMarginAt(Landroid/text/Spanned;I)I
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    const/4 v0, 0x0

    .line 9
    if-lt p2, p0, :cond_0

    .line 10
    .line 11
    return v0

    .line 12
    :cond_0
    add-int/lit8 p0, p2, 0x1

    .line 13
    .line 14
    const-class v1, Landroid/text/style/LeadingMarginSpan;

    .line 15
    .line 16
    invoke-interface {p1, p2, p0, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    check-cast p0, [Landroid/text/style/LeadingMarginSpan;

    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    array-length p1, p0

    .line 26
    move p2, v0

    .line 27
    move v1, p2

    .line 28
    :goto_0
    if-ge p2, p1, :cond_1

    .line 29
    .line 30
    aget-object v2, p0, p2

    .line 31
    .line 32
    invoke-interface {v2, v0}, Landroid/text/style/LeadingMarginSpan;->getLeadingMargin(Z)I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    add-int/2addr v1, v2

    .line 37
    add-int/lit8 p2, p2, 0x1

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_1
    return v1
.end method

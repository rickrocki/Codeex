.class public final Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;
.super Landroid/text/method/ArrowKeyMovementMethod;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;


# instance fields
.field private disallowsParentIntercept:Z

.field private final handler:Landroid/os/Handler;

.field private isLinkTouchActive:Z

.field private isTouchWithinTextBounds:Z

.field private longPressRunnable:Ljava/lang/Runnable;

.field private pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

.field private pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

.field private pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

.field private pressedTextOffset:Ljava/lang/Integer;

.field private startX:F

.field private startY:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->Companion:Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Landroid/text/method/ArrowKeyMovementMethod;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/os/Handler;

    .line 5
    .line 6
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->handler:Landroid/os/Handler;

    .line 14
    .line 15
    const/4 v0, 0x1

    .line 16
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isTouchWithinTextBounds:Z

    .line 17
    .line 18
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spans/LinkSpan;Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->scheduleLongPress$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkSpan;Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b([ILandroid/widget/TextView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->handleSpoilerTap$lambda$1([ILandroid/widget/TextView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final cancelLongPress()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->longPressRunnable:Ljava/lang/Runnable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->handler:Landroid/os/Handler;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->longPressRunnable:Ljava/lang/Runnable;

    .line 12
    .line 13
    return-void
.end method

.method private final charOffsetAt(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;
    .locals 2

    .line 1
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getX()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p1}, Landroid/widget/TextView;->getTotalPaddingLeft()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    int-to-float v0, v0

    .line 10
    sub-float/2addr p0, v0

    .line 11
    invoke-virtual {p1}, Landroid/view/View;->getScrollX()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    int-to-float v0, v0

    .line 16
    add-float/2addr p0, v0

    .line 17
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getY()F

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    invoke-virtual {p1}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    int-to-float v0, v0

    .line 26
    sub-float/2addr p2, v0

    .line 27
    invoke-virtual {p1}, Landroid/view/View;->getScrollY()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    int-to-float v0, v0

    .line 32
    add-float/2addr p2, v0

    .line 33
    invoke-virtual {p1}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    const/4 v0, 0x0

    .line 38
    if-nez p1, :cond_0

    .line 39
    .line 40
    return-object v0

    .line 41
    :cond_0
    const/4 v1, 0x0

    .line 42
    cmpg-float v1, p2, v1

    .line 43
    .line 44
    if-ltz v1, :cond_1

    .line 45
    .line 46
    invoke-virtual {p1}, Landroid/text/Layout;->getHeight()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    int-to-float v1, v1

    .line 51
    cmpl-float v1, p2, v1

    .line 52
    .line 53
    if-gtz v1, :cond_1

    .line 54
    .line 55
    float-to-int p2, p2

    .line 56
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineForVertical(I)I

    .line 57
    .line 58
    .line 59
    move-result p2

    .line 60
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineLeft(I)F

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    cmpg-float v1, p0, v1

    .line 65
    .line 66
    if-ltz v1, :cond_1

    .line 67
    .line 68
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineRight(I)F

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    cmpl-float v1, p0, v1

    .line 73
    .line 74
    if-gtz v1, :cond_1

    .line 75
    .line 76
    invoke-virtual {p1, p2, p0}, Landroid/text/Layout;->getOffsetForHorizontal(IF)I

    .line 77
    .line 78
    .line 79
    move-result p0

    .line 80
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    return-object p0

    .line 85
    :cond_1
    return-object v0
.end method

.method private final codeBlockPressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;
    .locals 0

    .line 1
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    check-cast p1, Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;

    .line 6
    .line 7
    return-object p1

    .line 8
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    :goto_0
    if-eqz p0, :cond_1

    .line 13
    .line 14
    instance-of p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;

    .line 15
    .line 16
    if-nez p1, :cond_1

    .line 17
    .line 18
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    goto :goto_0

    .line 23
    :cond_1
    instance-of p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;

    .line 24
    .line 25
    if-eqz p1, :cond_2

    .line 26
    .line 27
    check-cast p0, Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_2
    const/4 p0, 0x0

    .line 31
    return-object p0
.end method

.method public static final createInstance()Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->Companion:Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;->createInstance()Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    return-object v0
.end method

.method private final expandContiguousSpoilers(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;)Ljava/util/List;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            "Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;",
            ")",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const-class v0, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-interface {p1, v1, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, [Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 13
    .line 14
    array-length v0, p0

    .line 15
    const/4 v2, 0x1

    .line 16
    if-gt v0, v2, :cond_0

    .line 17
    .line 18
    invoke-static {p2}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :cond_0
    filled-new-array {p2}, [Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    new-instance v3, Ljava/util/LinkedHashSet;

    .line 28
    .line 29
    invoke-static {v2}, Lfp1;->d(I)I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    invoke-direct {v3, v4}, Ljava/util/LinkedHashSet;-><init>(I)V

    .line 34
    .line 35
    .line 36
    aget-object v0, v0, v1

    .line 37
    .line 38
    invoke-interface {v3, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    invoke-interface {p1, p2}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    invoke-interface {p1, p2}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 46
    .line 47
    .line 48
    move-result p2

    .line 49
    move v4, v2

    .line 50
    :goto_0
    if-eqz v4, :cond_5

    .line 51
    .line 52
    array-length v4, p0

    .line 53
    move v5, v1

    .line 54
    move v6, v5

    .line 55
    :goto_1
    if-ge v6, v4, :cond_4

    .line 56
    .line 57
    aget-object v7, p0, v6

    .line 58
    .line 59
    invoke-interface {v3, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result v8

    .line 63
    if-nez v8, :cond_3

    .line 64
    .line 65
    invoke-interface {p1, v7}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 66
    .line 67
    .line 68
    move-result v8

    .line 69
    invoke-interface {p1, v7}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 70
    .line 71
    .line 72
    move-result v9

    .line 73
    if-lt v9, v0, :cond_3

    .line 74
    .line 75
    if-gt v8, p2, :cond_3

    .line 76
    .line 77
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 78
    .line 79
    .line 80
    invoke-interface {v3, v7}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    if-ge v8, v0, :cond_1

    .line 84
    .line 85
    move v0, v8

    .line 86
    :cond_1
    if-le v9, p2, :cond_2

    .line 87
    .line 88
    move p2, v9

    .line 89
    :cond_2
    move v5, v2

    .line 90
    :cond_3
    add-int/lit8 v6, v6, 0x1

    .line 91
    .line 92
    goto :goto_1

    .line 93
    :cond_4
    move v4, v5

    .line 94
    goto :goto_0

    .line 95
    :cond_5
    new-instance p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$expandContiguousSpoilers$$inlined$sortedBy$1;

    .line 96
    .line 97
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$expandContiguousSpoilers$$inlined$sortedBy$1;-><init>(Landroid/text/Spannable;)V

    .line 98
    .line 99
    .line 100
    invoke-static {v3, p0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    return-object p0
.end method

.method private final findCodeBlockSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-nez p0, :cond_0

    .line 7
    .line 8
    return-object v0

    .line 9
    :cond_0
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getY()F

    .line 10
    .line 11
    .line 12
    move-result p3

    .line 13
    invoke-virtual {p1}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    int-to-float v1, v1

    .line 18
    sub-float/2addr p3, v1

    .line 19
    invoke-virtual {p1}, Landroid/view/View;->getScrollY()I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    int-to-float p1, p1

    .line 24
    add-float/2addr p3, p1

    .line 25
    const/4 p1, 0x0

    .line 26
    cmpg-float p1, p3, p1

    .line 27
    .line 28
    if-ltz p1, :cond_1

    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/text/Layout;->getHeight()I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    int-to-float p1, p1

    .line 35
    cmpl-float p1, p3, p1

    .line 36
    .line 37
    if-gtz p1, :cond_1

    .line 38
    .line 39
    float-to-int p1, p3

    .line 40
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineForVertical(I)I

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineStart(I)I

    .line 45
    .line 46
    .line 47
    move-result p3

    .line 48
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineEnd(I)I

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    const-class p1, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 53
    .line 54
    invoke-interface {p2, p3, p0, p1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    invoke-static {p0}, Lbb;->u([Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 66
    .line 67
    return-object p0

    .line 68
    :cond_1
    return-object v0
.end method

.method private final findImageSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/ImageSpan;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->charOffsetAt(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const-class p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 12
    .line 13
    invoke-interface {p2, p0, p0, p1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-static {p0}, Lbb;->u([Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    const/4 p0, 0x0

    .line 28
    return-object p0
.end method

.method private final findLinkSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/LinkSpan;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->charOffsetAt(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const-class p1, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 12
    .line 13
    invoke-interface {p2, p0, p0, p1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-static {p0}, Lbb;->u([Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    const/4 p0, 0x0

    .line 28
    return-object p0
.end method

.method private final handleSpoilerTap(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Z
    .locals 7

    .line 1
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->charOffsetAt(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p3

    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p3, :cond_5

    .line 7
    .line 8
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 9
    .line 10
    .line 11
    move-result p3

    .line 12
    const-class v1, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 13
    .line 14
    invoke-interface {p2, p3, p3, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p3

    .line 18
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    array-length v1, p3

    .line 22
    move v2, v0

    .line 23
    :goto_0
    const/4 v3, 0x0

    .line 24
    if-ge v2, v1, :cond_1

    .line 25
    .line 26
    aget-object v4, p3, v2

    .line 27
    .line 28
    move-object v5, v4

    .line 29
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 30
    .line 31
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getRevealed()Z

    .line 32
    .line 33
    .line 34
    move-result v6

    .line 35
    if-nez v6, :cond_0

    .line 36
    .line 37
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;->getRevealing()Z

    .line 38
    .line 39
    .line 40
    move-result v5

    .line 41
    if-eqz v5, :cond_2

    .line 42
    .line 43
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_1
    move-object v4, v3

    .line 47
    :cond_2
    check-cast v4, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 48
    .line 49
    if-eqz v4, :cond_5

    .line 50
    .line 51
    instance-of p3, p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerCapable;

    .line 52
    .line 53
    if-eqz p3, :cond_3

    .line 54
    .line 55
    move-object v3, p1

    .line 56
    check-cast v3, Lcom/swmansion/enriched/markdown/spoiler/SpoilerCapable;

    .line 57
    .line 58
    :cond_3
    if-eqz v3, :cond_5

    .line 59
    .line 60
    invoke-interface {v3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerCapable;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 61
    .line 62
    .line 63
    move-result-object p3

    .line 64
    if-eqz p3, :cond_5

    .line 65
    .line 66
    invoke-direct {p0, p2, v4}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->expandContiguousSpoilers(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;)Ljava/util/List;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 71
    .line 72
    .line 73
    move-result p2

    .line 74
    filled-new-array {p2}, [I

    .line 75
    .line 76
    .line 77
    move-result-object p2

    .line 78
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 83
    .line 84
    .line 85
    move-result v0

    .line 86
    if-eqz v0, :cond_4

    .line 87
    .line 88
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    move-result-object v0

    .line 92
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 93
    .line 94
    new-instance v1, Lr2;

    .line 95
    .line 96
    const/16 v2, 0xf

    .line 97
    .line 98
    invoke-direct {v1, p2, p1, v2}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {p3, v0, v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->revealSpan(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lsy0;)V

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_4
    invoke-virtual {p1}, Landroid/view/View;->invalidate()V

    .line 106
    .line 107
    .line 108
    const/4 p0, 0x1

    .line 109
    return p0

    .line 110
    :cond_5
    return v0
.end method

.method private static final handleSpoilerTap$lambda$1([ILandroid/widget/TextView;)Ln13;
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    aget v1, p0, v0

    .line 3
    .line 4
    add-int/lit8 v1, v1, -0x1

    .line 5
    .line 6
    aput v1, p0, v0

    .line 7
    .line 8
    if-gtz v1, :cond_0

    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/view/View;->invalidate()V

    .line 11
    .line 12
    .line 13
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 14
    .line 15
    return-object p0
.end method

.method private final imagePressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;
    .locals 0

    .line 1
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    check-cast p1, Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;

    .line 6
    .line 7
    return-object p1

    .line 8
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    :goto_0
    if-eqz p0, :cond_1

    .line 13
    .line 14
    instance-of p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;

    .line 15
    .line 16
    if-nez p1, :cond_1

    .line 17
    .line 18
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    goto :goto_0

    .line 23
    :cond_1
    instance-of p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;

    .line 24
    .line 25
    if-eqz p1, :cond_2

    .line 26
    .line 27
    check-cast p0, Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_2
    const/4 p0, 0x0

    .line 31
    return-object p0
.end method

.method private final isOnInteractiveSpan(Landroid/text/Spannable;I)Z
    .locals 1

    .line 1
    add-int/lit8 p0, p2, 0x1

    .line 2
    .line 3
    const-class v0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 4
    .line 5
    invoke-interface {p1, p2, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    array-length v0, v0

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    const-class v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 16
    .line 17
    invoke-interface {p1, p2, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    array-length p0, p0

    .line 25
    if-nez p0, :cond_0

    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    return p0

    .line 29
    :cond_0
    const/4 p0, 0x1

    .line 30
    return p0
.end method

.method private final nearestCharOffset(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;
    .locals 6

    .line 1
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getX()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p1}, Landroid/widget/TextView;->getTotalPaddingLeft()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    int-to-float v0, v0

    .line 10
    sub-float/2addr p0, v0

    .line 11
    invoke-virtual {p1}, Landroid/view/View;->getScrollX()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    int-to-float v0, v0

    .line 16
    add-float/2addr p0, v0

    .line 17
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getY()F

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    invoke-virtual {p1}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    int-to-float v0, v0

    .line 26
    sub-float/2addr p2, v0

    .line 27
    invoke-virtual {p1}, Landroid/view/View;->getScrollY()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    int-to-float v0, v0

    .line 32
    add-float/2addr p2, v0

    .line 33
    invoke-virtual {p1}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    const/4 v0, 0x0

    .line 38
    if-nez p1, :cond_0

    .line 39
    .line 40
    return-object v0

    .line 41
    :cond_0
    const/4 v1, 0x0

    .line 42
    cmpg-float v1, p2, v1

    .line 43
    .line 44
    if-ltz v1, :cond_6

    .line 45
    .line 46
    invoke-virtual {p1}, Landroid/text/Layout;->getHeight()I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    int-to-float v1, v1

    .line 51
    cmpl-float v1, p2, v1

    .line 52
    .line 53
    if-gtz v1, :cond_6

    .line 54
    .line 55
    float-to-int p2, p2

    .line 56
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineForVertical(I)I

    .line 57
    .line 58
    .line 59
    move-result p2

    .line 60
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineStart(I)I

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineEnd(I)I

    .line 65
    .line 66
    .line 67
    move-result v2

    .line 68
    add-int/lit8 v3, v2, -0x1

    .line 69
    .line 70
    if-le v3, v1, :cond_1

    .line 71
    .line 72
    invoke-virtual {p1}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 73
    .line 74
    .line 75
    move-result-object v4

    .line 76
    invoke-interface {v4, v3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    const/16 v5, 0xa

    .line 81
    .line 82
    if-ne v4, v5, :cond_1

    .line 83
    .line 84
    add-int/lit8 v3, v2, -0x2

    .line 85
    .line 86
    :cond_1
    if-ge v3, v1, :cond_2

    .line 87
    .line 88
    return-object v0

    .line 89
    :cond_2
    invoke-virtual {p1, p2, p0}, Landroid/text/Layout;->getOffsetForHorizontal(IF)I

    .line 90
    .line 91
    .line 92
    move-result v0

    .line 93
    invoke-virtual {p1, v0}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 98
    .line 99
    .line 100
    move-result p1

    .line 101
    const/4 p2, -0x1

    .line 102
    const/4 v4, 0x0

    .line 103
    const/4 v5, 0x1

    .line 104
    if-ne p1, p2, :cond_3

    .line 105
    .line 106
    cmpl-float p0, p0, v2

    .line 107
    .line 108
    if-lez p0, :cond_4

    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_3
    cmpg-float p0, p0, v2

    .line 112
    .line 113
    if-gez p0, :cond_4

    .line 114
    .line 115
    :goto_0
    move v4, v5

    .line 116
    :cond_4
    if-le v0, v1, :cond_5

    .line 117
    .line 118
    if-eqz v4, :cond_5

    .line 119
    .line 120
    add-int/lit8 v0, v0, -0x1

    .line 121
    .line 122
    :cond_5
    invoke-static {v0, v1, v3}, Lhw3;->c(III)I

    .line 123
    .line 124
    .line 125
    move-result p0

    .line 126
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    return-object p0

    .line 131
    :cond_6
    return-object v0
.end method

.method private final releaseParentIntercept(Landroid/widget/TextView;)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->disallowsParentIntercept:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->disallowsParentIntercept:Z

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    if-eqz p0, :cond_0

    .line 13
    .line 14
    invoke-interface {p0, v0}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method private final scheduleLongPress(Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/spans/LinkSpan;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->cancelLongPress()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/widget/TextView;->cancelLongPress()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Lh;

    .line 8
    .line 9
    const/16 v1, 0x1a

    .line 10
    .line 11
    invoke-direct {v0, p2, p1, p0, v1}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 12
    .line 13
    .line 14
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->handler:Landroid/os/Handler;

    .line 15
    .line 16
    invoke-static {}, Landroid/view/ViewConfiguration;->getLongPressTimeout()I

    .line 17
    .line 18
    .line 19
    move-result p2

    .line 20
    int-to-long v1, p2

    .line 21
    invoke-virtual {p1, v0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 22
    .line 23
    .line 24
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->longPressRunnable:Ljava/lang/Runnable;

    .line 25
    .line 26
    return-void
.end method

.method private static final scheduleLongPress$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkSpan;Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->onLongClick(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/widget/TextView;->cancelLongPress()V

    .line 8
    .line 9
    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    iput-object p0, p2, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->longPressRunnable:Ljava/lang/Runnable;

    .line 12
    .line 13
    return-void
.end method

.method private final textPressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;
    .locals 1

    .line 1
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    check-cast p1, Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;

    .line 6
    .line 7
    return-object p1

    .line 8
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    :goto_0
    const/4 p1, 0x0

    .line 13
    if-eqz p0, :cond_2

    .line 14
    .line 15
    instance-of v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;

    .line 16
    .line 17
    if-nez v0, :cond_2

    .line 18
    .line 19
    instance-of v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 20
    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    return-object p1

    .line 24
    :cond_1
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    goto :goto_0

    .line 29
    :cond_2
    instance-of v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;

    .line 30
    .line 31
    if-eqz v0, :cond_3

    .line 32
    .line 33
    check-cast p0, Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;

    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_3
    return-object p1
.end method


# virtual methods
.method public final isLinkTouchActive()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isLinkTouchActive:Z

    .line 2
    .line 3
    return p0
.end method

.method public onTouchEvent(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Z
    .locals 7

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
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getAction()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v1, 0x0

    .line 15
    const/4 v2, 0x1

    .line 16
    const/4 v3, 0x0

    .line 17
    if-eqz v0, :cond_a

    .line 18
    .line 19
    if-eq v0, v2, :cond_2

    .line 20
    .line 21
    const/4 v2, 0x2

    .line 22
    if-eq v0, v2, :cond_0

    .line 23
    .line 24
    const/4 v2, 0x3

    .line 25
    if-ne v0, v2, :cond_11

    .line 26
    .line 27
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->cancelLongPress()V

    .line 28
    .line 29
    .line 30
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isLinkTouchActive:Z

    .line 31
    .line 32
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 33
    .line 34
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 35
    .line 36
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 37
    .line 38
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedTextOffset:Ljava/lang/Integer;

    .line 39
    .line 40
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->releaseParentIntercept(Landroid/widget/TextView;)V

    .line 41
    .line 42
    .line 43
    goto/16 :goto_4

    .line 44
    .line 45
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-static {v0}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getX()F

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    iget v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->startX:F

    .line 58
    .line 59
    sub-float/2addr v2, v4

    .line 60
    invoke-static {v2}, Ljava/lang/Math;->abs(F)F

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    invoke-virtual {v0}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 65
    .line 66
    .line 67
    move-result v4

    .line 68
    int-to-float v4, v4

    .line 69
    cmpl-float v2, v2, v4

    .line 70
    .line 71
    if-gtz v2, :cond_1

    .line 72
    .line 73
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getY()F

    .line 74
    .line 75
    .line 76
    move-result v2

    .line 77
    iget v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->startY:F

    .line 78
    .line 79
    sub-float/2addr v2, v4

    .line 80
    invoke-static {v2}, Ljava/lang/Math;->abs(F)F

    .line 81
    .line 82
    .line 83
    move-result v2

    .line 84
    invoke-virtual {v0}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    int-to-float v0, v0

    .line 89
    cmpl-float v0, v2, v0

    .line 90
    .line 91
    if-lez v0, :cond_11

    .line 92
    .line 93
    :cond_1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->cancelLongPress()V

    .line 94
    .line 95
    .line 96
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isLinkTouchActive:Z

    .line 97
    .line 98
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 99
    .line 100
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 101
    .line 102
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 103
    .line 104
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedTextOffset:Ljava/lang/Integer;

    .line 105
    .line 106
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->releaseParentIntercept(Landroid/widget/TextView;)V

    .line 107
    .line 108
    .line 109
    goto/16 :goto_4

    .line 110
    .line 111
    :cond_2
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->cancelLongPress()V

    .line 112
    .line 113
    .line 114
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 115
    .line 116
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 117
    .line 118
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 119
    .line 120
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedTextOffset:Ljava/lang/Integer;

    .line 121
    .line 122
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isLinkTouchActive:Z

    .line 123
    .line 124
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 125
    .line 126
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 127
    .line 128
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 129
    .line 130
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedTextOffset:Ljava/lang/Integer;

    .line 131
    .line 132
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->releaseParentIntercept(Landroid/widget/TextView;)V

    .line 133
    .line 134
    .line 135
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->handleSpoilerTap(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Z

    .line 136
    .line 137
    .line 138
    move-result v3

    .line 139
    if-eqz v3, :cond_3

    .line 140
    .line 141
    return v2

    .line 142
    :cond_3
    if-eqz v0, :cond_4

    .line 143
    .line 144
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->findLinkSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 145
    .line 146
    .line 147
    move-result-object v3

    .line 148
    if-ne v3, v0, :cond_4

    .line 149
    .line 150
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->onClick(Landroid/view/View;)V

    .line 151
    .line 152
    .line 153
    return v2

    .line 154
    :cond_4
    if-eqz v4, :cond_6

    .line 155
    .line 156
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->findImageSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 157
    .line 158
    .line 159
    move-result-object v0

    .line 160
    if-ne v0, v4, :cond_6

    .line 161
    .line 162
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->imagePressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;

    .line 163
    .line 164
    .line 165
    move-result-object p0

    .line 166
    if-eqz p0, :cond_5

    .line 167
    .line 168
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object p1

    .line 172
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getAltText()Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object p2

    .line 176
    invoke-interface {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;->emitOnImagePress(Ljava/lang/String;Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    :cond_5
    return v2

    .line 180
    :cond_6
    if-eqz v5, :cond_8

    .line 181
    .line 182
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->findCodeBlockSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 183
    .line 184
    .line 185
    move-result-object v0

    .line 186
    if-ne v0, v5, :cond_8

    .line 187
    .line 188
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->codeBlockPressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;

    .line 189
    .line 190
    .line 191
    move-result-object p0

    .line 192
    if-eqz p0, :cond_7

    .line 193
    .line 194
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->getCode()Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object p1

    .line 198
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;->getLanguage()Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object p2

    .line 202
    invoke-interface {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;->emitOnCodeBlockPress(Ljava/lang/String;Ljava/lang/String;)V

    .line 203
    .line 204
    .line 205
    :cond_7
    return v2

    .line 206
    :cond_8
    if-eqz v6, :cond_11

    .line 207
    .line 208
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->nearestCharOffset(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;

    .line 209
    .line 210
    .line 211
    move-result-object v0

    .line 212
    if-eqz v0, :cond_11

    .line 213
    .line 214
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->textPressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;

    .line 215
    .line 216
    .line 217
    move-result-object p0

    .line 218
    if-eqz p0, :cond_9

    .line 219
    .line 220
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 221
    .line 222
    .line 223
    move-result p1

    .line 224
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object p2

    .line 228
    invoke-interface {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;->emitOnTextPress(ILjava/lang/String;)V

    .line 229
    .line 230
    .line 231
    :cond_9
    return v2

    .line 232
    :cond_a
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getX()F

    .line 233
    .line 234
    .line 235
    move-result v0

    .line 236
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->startX:F

    .line 237
    .line 238
    invoke-virtual {p3}, Landroid/view/MotionEvent;->getY()F

    .line 239
    .line 240
    .line 241
    move-result v0

    .line 242
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->startY:F

    .line 243
    .line 244
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->findLinkSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 245
    .line 246
    .line 247
    move-result-object v0

    .line 248
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 249
    .line 250
    if-nez v0, :cond_b

    .line 251
    .line 252
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->imagePressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;

    .line 253
    .line 254
    .line 255
    move-result-object v0

    .line 256
    if-eqz v0, :cond_b

    .line 257
    .line 258
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;->getImagePressEnabled()Z

    .line 259
    .line 260
    .line 261
    move-result v0

    .line 262
    if-ne v0, v2, :cond_b

    .line 263
    .line 264
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->findImageSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 265
    .line 266
    .line 267
    move-result-object v0

    .line 268
    goto :goto_0

    .line 269
    :cond_b
    move-object v0, v3

    .line 270
    :goto_0
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 271
    .line 272
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 273
    .line 274
    if-nez v4, :cond_c

    .line 275
    .line 276
    if-nez v0, :cond_c

    .line 277
    .line 278
    invoke-virtual {p1}, Landroid/widget/TextView;->hasSelection()Z

    .line 279
    .line 280
    .line 281
    move-result v0

    .line 282
    if-nez v0, :cond_c

    .line 283
    .line 284
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->codeBlockPressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;

    .line 285
    .line 286
    .line 287
    move-result-object v0

    .line 288
    if-eqz v0, :cond_c

    .line 289
    .line 290
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;->getCodeBlockPressEnabled()Z

    .line 291
    .line 292
    .line 293
    move-result v0

    .line 294
    if-ne v0, v2, :cond_c

    .line 295
    .line 296
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->findCodeBlockSpan(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 297
    .line 298
    .line 299
    move-result-object v0

    .line 300
    goto :goto_1

    .line 301
    :cond_c
    move-object v0, v3

    .line 302
    :goto_1
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 303
    .line 304
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 305
    .line 306
    if-nez v4, :cond_d

    .line 307
    .line 308
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 309
    .line 310
    if-nez v4, :cond_d

    .line 311
    .line 312
    if-nez v0, :cond_d

    .line 313
    .line 314
    invoke-virtual {p1}, Landroid/widget/TextView;->hasSelection()Z

    .line 315
    .line 316
    .line 317
    move-result v0

    .line 318
    if-nez v0, :cond_d

    .line 319
    .line 320
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->textPressHost(Landroid/view/View;)Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;

    .line 321
    .line 322
    .line 323
    move-result-object v0

    .line 324
    if-eqz v0, :cond_d

    .line 325
    .line 326
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;->getTextPressEnabled()Z

    .line 327
    .line 328
    .line 329
    move-result v0

    .line 330
    if-ne v0, v2, :cond_d

    .line 331
    .line 332
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->nearestCharOffset(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;

    .line 333
    .line 334
    .line 335
    move-result-object v0

    .line 336
    if-eqz v0, :cond_d

    .line 337
    .line 338
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 339
    .line 340
    .line 341
    move-result v4

    .line 342
    invoke-direct {p0, p2, v4}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isOnInteractiveSpan(Landroid/text/Spannable;I)Z

    .line 343
    .line 344
    .line 345
    move-result v4

    .line 346
    if-nez v4, :cond_d

    .line 347
    .line 348
    move-object v3, v0

    .line 349
    :cond_d
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedTextOffset:Ljava/lang/Integer;

    .line 350
    .line 351
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 352
    .line 353
    if-nez v0, :cond_e

    .line 354
    .line 355
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedImage:Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 356
    .line 357
    if-nez v0, :cond_e

    .line 358
    .line 359
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 360
    .line 361
    if-nez v0, :cond_e

    .line 362
    .line 363
    if-nez v3, :cond_e

    .line 364
    .line 365
    move v0, v1

    .line 366
    goto :goto_2

    .line 367
    :cond_e
    move v0, v2

    .line 368
    :goto_2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isLinkTouchActive:Z

    .line 369
    .line 370
    invoke-direct {p0, p1, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->charOffsetAt(Landroid/widget/TextView;Landroid/view/MotionEvent;)Ljava/lang/Integer;

    .line 371
    .line 372
    .line 373
    move-result-object v0

    .line 374
    if-nez v0, :cond_f

    .line 375
    .line 376
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedCodeBlock:Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 377
    .line 378
    if-nez v0, :cond_f

    .line 379
    .line 380
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedTextOffset:Ljava/lang/Integer;

    .line 381
    .line 382
    if-nez v0, :cond_f

    .line 383
    .line 384
    move v0, v1

    .line 385
    goto :goto_3

    .line 386
    :cond_f
    move v0, v2

    .line 387
    :goto_3
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isTouchWithinTextBounds:Z

    .line 388
    .line 389
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->pressedLink:Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 390
    .line 391
    if-eqz v0, :cond_10

    .line 392
    .line 393
    invoke-direct {p0, p1, v0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->scheduleLongPress(Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/spans/LinkSpan;)V

    .line 394
    .line 395
    .line 396
    :cond_10
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isLinkTouchActive:Z

    .line 397
    .line 398
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->disallowsParentIntercept:Z

    .line 399
    .line 400
    if-eqz v0, :cond_11

    .line 401
    .line 402
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 403
    .line 404
    .line 405
    move-result-object v0

    .line 406
    if-eqz v0, :cond_11

    .line 407
    .line 408
    invoke-interface {v0, v2}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 409
    .line 410
    .line 411
    :cond_11
    :goto_4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->isTouchWithinTextBounds:Z

    .line 412
    .line 413
    if-nez v0, :cond_12

    .line 414
    .line 415
    return v1

    .line 416
    :cond_12
    invoke-super {p0, p1, p2, p3}, Landroid/text/method/ArrowKeyMovementMethod;->onTouchEvent(Landroid/widget/TextView;Landroid/text/Spannable;Landroid/view/MotionEvent;)Z

    .line 417
    .line 418
    .line 419
    move-result p0

    .line 420
    return p0
.end method

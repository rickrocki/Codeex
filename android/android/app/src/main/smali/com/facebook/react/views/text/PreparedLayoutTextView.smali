.class public final Lcom/facebook/react/views/text/PreparedLayoutTextView;
.super Landroid/view/ViewGroup;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/uimanager/ReactCompoundView;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;,
        Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;,
        Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;

.field private static final selectionPaint:Landroid/graphics/Paint;


# instance fields
.field private clickableSpans:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "+",
            "Landroid/text/style/ClickableSpan;",
            ">;"
        }
    .end annotation
.end field

.field private lastFrameTimeNanos:J

.field private overflow:Lcom/facebook/react/uimanager/style/Overflow;

.field private preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

.field private selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

.field private selectionColor:Ljava/lang/Integer;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->Companion:Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;

    .line 8
    .line 9
    new-instance v0, Landroid/graphics/Paint;

    .line 10
    .line 11
    invoke-direct {v0}, Landroid/graphics/Paint;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionPaint:Landroid/graphics/Paint;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Landroid/view/ViewGroup;-><init>(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    sget-object p1, Lvk0;->W:Lvk0;

    .line 8
    .line 9
    iput-object p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clickableSpans:Ljava/util/List;

    .line 10
    .line 11
    sget-object p1, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 12
    .line 13
    iput-object p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 14
    .line 15
    const/4 p1, 0x0

    .line 16
    invoke-virtual {p0, p1}, Landroid/view/View;->setWillNotDraw(Z)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private final findRootView()Lcom/facebook/react/uimanager/RootView;
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    if-eqz p0, :cond_1

    .line 6
    .line 7
    instance-of v0, p0, Lcom/facebook/react/uimanager/RootView;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast p0, Lcom/facebook/react/uimanager/RootView;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    goto :goto_0

    .line 19
    :cond_1
    const/4 p0, 0x0

    .line 20
    return-object p0
.end method

.method private final getSpanInCoords(IILjava/lang/Class;)Ljava/lang/Object;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">(II",
            "Ljava/lang/Class<",
            "TT;>;)TT;"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->getTextOffsetAt(II)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    const/4 p2, 0x0

    .line 6
    if-gez p1, :cond_0

    .line 7
    .line 8
    return-object p2

    .line 9
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 10
    .line 11
    if-eqz p0, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    if-eqz p0, :cond_1

    .line 18
    .line 19
    invoke-virtual {p0}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    goto :goto_0

    .line 24
    :cond_1
    move-object p0, p2

    .line 25
    :goto_0
    instance-of v0, p0, Landroid/text/Spanned;

    .line 26
    .line 27
    if-eqz v0, :cond_2

    .line 28
    .line 29
    check-cast p0, Landroid/text/Spanned;

    .line 30
    .line 31
    goto :goto_1

    .line 32
    :cond_2
    move-object p0, p2

    .line 33
    :goto_1
    if-nez p0, :cond_3

    .line 34
    .line 35
    return-object p2

    .line 36
    :cond_3
    invoke-interface {p0, p1, p1, p3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p3

    .line 40
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    array-length v0, p3

    .line 44
    if-nez v0, :cond_4

    .line 45
    .line 46
    return-object p2

    .line 47
    :cond_4
    array-length v0, p3

    .line 48
    const/4 v1, 0x2

    .line 49
    if-gt v0, v1, :cond_9

    .line 50
    .line 51
    array-length v0, p3

    .line 52
    const/4 v1, 0x0

    .line 53
    :goto_2
    if-ge v1, v0, :cond_8

    .line 54
    .line 55
    aget-object v2, p3, v1

    .line 56
    .line 57
    invoke-interface {p0, v2}, Landroid/text/Spanned;->getSpanFlags(Ljava/lang/Object;)I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    and-int/lit8 v4, v3, 0x12

    .line 62
    .line 63
    if-nez v4, :cond_5

    .line 64
    .line 65
    and-int/lit8 v5, v3, 0x11

    .line 66
    .line 67
    if-nez v5, :cond_5

    .line 68
    .line 69
    invoke-interface {p0, v2}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 70
    .line 71
    .line 72
    move-result v5

    .line 73
    add-int/lit8 v5, v5, 0x1

    .line 74
    .line 75
    goto :goto_3

    .line 76
    :cond_5
    invoke-interface {p0, v2}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 77
    .line 78
    .line 79
    move-result v5

    .line 80
    :goto_3
    if-nez v4, :cond_6

    .line 81
    .line 82
    and-int/lit8 v3, v3, 0x22

    .line 83
    .line 84
    if-nez v3, :cond_6

    .line 85
    .line 86
    invoke-interface {p0, v2}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 87
    .line 88
    .line 89
    move-result v3

    .line 90
    add-int/lit8 v3, v3, -0x1

    .line 91
    .line 92
    goto :goto_4

    .line 93
    :cond_6
    invoke-interface {p0, v2}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 94
    .line 95
    .line 96
    move-result v3

    .line 97
    :goto_4
    if-lt p1, v5, :cond_7

    .line 98
    .line 99
    if-gt p1, v3, :cond_7

    .line 100
    .line 101
    return-object v2

    .line 102
    :cond_7
    add-int/lit8 v1, v1, 0x1

    .line 103
    .line 104
    goto :goto_2

    .line 105
    :cond_8
    return-object p2

    .line 106
    :cond_9
    const-string p0, "Check failed."

    .line 107
    .line 108
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    return-object p2
.end method

.method private final getTextOffsetAt(II)I
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    sub-int/2addr p1, v0

    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    iget-object v1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 11
    .line 12
    const/4 v2, 0x0

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1}, Lcom/facebook/react/views/text/PreparedLayout;->getVerticalOffset()F

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    invoke-static {v1}, Lhj3;->b(F)I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    move v1, v2

    .line 25
    :goto_0
    add-int/2addr v0, v1

    .line 26
    sub-int/2addr p2, v0

    .line 27
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 28
    .line 29
    const/4 v0, -0x1

    .line 30
    if-eqz p0, :cond_4

    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    if-eqz p0, :cond_4

    .line 37
    .line 38
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getLineForVertical(I)I

    .line 39
    .line 40
    .line 41
    move-result p2

    .line 42
    invoke-virtual {p0}, Landroid/text/Layout;->getAlignment()Landroid/text/Layout$Alignment;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    sget-object v3, Landroid/text/Layout$Alignment;->ALIGN_CENTER:Landroid/text/Layout$Alignment;

    .line 47
    .line 48
    if-ne v1, v3, :cond_1

    .line 49
    .line 50
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getLineLeft(I)F

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getLineRight(I)F

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    goto :goto_1

    .line 59
    :cond_1
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 60
    .line 61
    .line 62
    move-result v1

    .line 63
    if-ne v1, v0, :cond_2

    .line 64
    .line 65
    const/4 v2, 0x1

    .line 66
    :cond_2
    if-eqz v2, :cond_3

    .line 67
    .line 68
    invoke-virtual {p0}, Landroid/text/Layout;->getWidth()I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    int-to-float v1, v1

    .line 73
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getLineMax(I)F

    .line 74
    .line 75
    .line 76
    move-result v2

    .line 77
    sub-float/2addr v1, v2

    .line 78
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getParagraphRight(I)I

    .line 79
    .line 80
    .line 81
    move-result v2

    .line 82
    int-to-float v2, v2

    .line 83
    goto :goto_1

    .line 84
    :cond_3
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getParagraphLeft(I)I

    .line 85
    .line 86
    .line 87
    move-result v1

    .line 88
    int-to-float v1, v1

    .line 89
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getLineMax(I)F

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    :goto_1
    int-to-float p1, p1

    .line 94
    cmpg-float v1, p1, v1

    .line 95
    .line 96
    if-ltz v1, :cond_4

    .line 97
    .line 98
    cmpl-float v1, p1, v2

    .line 99
    .line 100
    if-gtz v1, :cond_4

    .line 101
    .line 102
    :try_start_0
    invoke-virtual {p0, p2, p1}, Landroid/text/Layout;->getOffsetForHorizontal(IF)I

    .line 103
    .line 104
    .line 105
    move-result p0
    :try_end_0
    .catch Ljava/lang/ArrayIndexOutOfBoundsException; {:try_start_0 .. :try_end_0} :catch_0

    .line 106
    return p0

    .line 107
    :catch_0
    :cond_4
    return v0
.end method


# virtual methods
.method public final clearSelection()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public dispatchHoverEvent(Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Landroid/view/ViewGroup;->dispatchHoverEvent(Landroid/view/MotionEvent;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public dispatchKeyEvent(Landroid/view/KeyEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lu63;->f(Landroid/view/View;)Lt0;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    instance-of v1, v0, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;

    .line 9
    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    check-cast v0, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;

    .line 13
    .line 14
    invoke-virtual {v0, p1}, Ldp0;->dispatchKeyEvent(Landroid/view/KeyEvent;)Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-nez v0, :cond_1

    .line 19
    .line 20
    :cond_0
    invoke-super {p0, p1}, Landroid/view/ViewGroup;->dispatchKeyEvent(Landroid/view/KeyEvent;)Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_2

    .line 25
    .line 26
    :cond_1
    const/4 p0, 0x1

    .line 27
    return p0

    .line 28
    :cond_2
    const/4 p0, 0x0

    .line 29
    return p0
.end method

.method public final getOverflow()Lcom/facebook/react/uimanager/style/Overflow;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPreparedLayout()Lcom/facebook/react/views/text/PreparedLayout;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSelectionColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getText()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayout;->getSourceText()Ljava/lang/CharSequence;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return-object p0
.end method

.method public hasOverlappingRendering()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 14

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 5
    .line 6
    sget-object v1, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 7
    .line 8
    if-eq v0, v1, :cond_0

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->clipToPaddingBox(Landroid/view/View;Landroid/graphics/Canvas;)V

    .line 11
    .line 12
    .line 13
    :cond_0
    invoke-super {p0, p1}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    int-to-float v0, v0

    .line 21
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    int-to-float v1, v1

    .line 26
    iget-object v2, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 27
    .line 28
    if-eqz v2, :cond_1

    .line 29
    .line 30
    invoke-virtual {v2}, Lcom/facebook/react/views/text/PreparedLayout;->getVerticalOffset()F

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    goto :goto_0

    .line 35
    :cond_1
    const/4 v2, 0x0

    .line 36
    :goto_0
    add-float/2addr v1, v2

    .line 37
    invoke-virtual {p1, v0, v1}, Landroid/graphics/Canvas;->translate(FF)V

    .line 38
    .line 39
    .line 40
    iget-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 41
    .line 42
    const/4 v1, 0x0

    .line 43
    if-eqz v0, :cond_2

    .line 44
    .line 45
    invoke-virtual {v0}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    move-object v6, v0

    .line 50
    goto :goto_1

    .line 51
    :cond_2
    move-object v6, v1

    .line 52
    :goto_1
    if-eqz v6, :cond_12

    .line 53
    .line 54
    iget-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 55
    .line 56
    if-eqz v0, :cond_4

    .line 57
    .line 58
    sget-object v0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionPaint:Landroid/graphics/Paint;

    .line 59
    .line 60
    iget-object v2, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionColor:Ljava/lang/Integer;

    .line 61
    .line 62
    if-eqz v2, :cond_3

    .line 63
    .line 64
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 65
    .line 66
    .line 67
    move-result v2

    .line 68
    goto :goto_2

    .line 69
    :cond_3
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 70
    .line 71
    .line 72
    move-result-object v2

    .line 73
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    invoke-static {v2}, Lcom/facebook/react/views/text/DefaultStyleValuesUtil;->getDefaultTextColorHighlight(Landroid/content/Context;)I

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    :goto_2
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setColor(I)V

    .line 81
    .line 82
    .line 83
    :cond_4
    invoke-virtual {v6}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    instance-of v2, v0, Landroid/text/Spanned;

    .line 88
    .line 89
    if-eqz v2, :cond_5

    .line 90
    .line 91
    check-cast v0, Landroid/text/Spanned;

    .line 92
    .line 93
    goto :goto_3

    .line 94
    :cond_5
    move-object v0, v1

    .line 95
    :goto_3
    const/4 v2, 0x0

    .line 96
    if-eqz v0, :cond_6

    .line 97
    .line 98
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 99
    .line 100
    .line 101
    move-result v3

    .line 102
    const-class v4, Lcom/facebook/react/views/text/internal/span/CanvasEffectSpan;

    .line 103
    .line 104
    invoke-interface {v0, v2, v3, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v3

    .line 108
    check-cast v3, [Lcom/facebook/react/views/text/internal/span/CanvasEffectSpan;

    .line 109
    .line 110
    if-nez v3, :cond_7

    .line 111
    .line 112
    :cond_6
    new-array v3, v2, [Lcom/facebook/react/views/text/internal/span/CanvasEffectSpan;

    .line 113
    .line 114
    :cond_7
    if-eqz v0, :cond_8

    .line 115
    .line 116
    array-length v4, v3

    .line 117
    move v5, v2

    .line 118
    :goto_4
    if-ge v5, v4, :cond_8

    .line 119
    .line 120
    aget-object v7, v3, v5

    .line 121
    .line 122
    invoke-interface {v0, v7}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 123
    .line 124
    .line 125
    move-result v8

    .line 126
    invoke-interface {v0, v7}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 127
    .line 128
    .line 129
    move-result v9

    .line 130
    invoke-virtual {v7, v8, v9, p1, v6}, Lcom/facebook/react/views/text/internal/span/CanvasEffectSpan;->onPreDraw(IILandroid/graphics/Canvas;Landroid/text/Layout;)V

    .line 131
    .line 132
    .line 133
    add-int/lit8 v5, v5, 0x1

    .line 134
    .line 135
    goto :goto_4

    .line 136
    :cond_8
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 137
    .line 138
    const/16 v5, 0x22

    .line 139
    .line 140
    if-lt v4, v5, :cond_a

    .line 141
    .line 142
    sget-object v4, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->INSTANCE:Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;

    .line 143
    .line 144
    iget-object v5, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 145
    .line 146
    if-eqz v5, :cond_9

    .line 147
    .line 148
    invoke-virtual {v5}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->getPath()Landroid/graphics/Path;

    .line 149
    .line 150
    .line 151
    move-result-object v1

    .line 152
    :cond_9
    sget-object v5, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionPaint:Landroid/graphics/Paint;

    .line 153
    .line 154
    invoke-virtual {v4, v6, p1, v1, v5}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Api34Utils;->draw(Landroid/text/Layout;Landroid/graphics/Canvas;Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 155
    .line 156
    .line 157
    goto :goto_5

    .line 158
    :cond_a
    iget-object v4, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 159
    .line 160
    if-eqz v4, :cond_b

    .line 161
    .line 162
    invoke-virtual {v4}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->getPath()Landroid/graphics/Path;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    :cond_b
    sget-object v4, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionPaint:Landroid/graphics/Paint;

    .line 167
    .line 168
    invoke-virtual {v6, p1, v1, v4, v2}, Landroid/text/Layout;->draw(Landroid/graphics/Canvas;Landroid/graphics/Path;Landroid/graphics/Paint;I)V

    .line 169
    .line 170
    .line 171
    :goto_5
    if-eqz v0, :cond_c

    .line 172
    .line 173
    array-length v1, v3

    .line 174
    move v4, v2

    .line 175
    :goto_6
    if-ge v4, v1, :cond_c

    .line 176
    .line 177
    aget-object v5, v3, v4

    .line 178
    .line 179
    invoke-interface {v0, v5}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 180
    .line 181
    .line 182
    move-result v7

    .line 183
    invoke-interface {v0, v5}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 184
    .line 185
    .line 186
    move-result v8

    .line 187
    invoke-virtual {v5, v7, v8, p1, v6}, Lcom/facebook/react/views/text/internal/span/CanvasEffectSpan;->onDraw(IILandroid/graphics/Canvas;Landroid/text/Layout;)V

    .line 188
    .line 189
    .line 190
    add-int/lit8 v4, v4, 0x1

    .line 191
    .line 192
    goto :goto_6

    .line 193
    :cond_c
    if-eqz v0, :cond_12

    .line 194
    .line 195
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 196
    .line 197
    .line 198
    move-result v1

    .line 199
    const-class v3, Lcom/facebook/react/views/text/internal/span/AnimatedEffectSpan;

    .line 200
    .line 201
    invoke-interface {v0, v2, v1, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v1

    .line 205
    check-cast v1, [Lcom/facebook/react/views/text/internal/span/AnimatedEffectSpan;

    .line 206
    .line 207
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 208
    .line 209
    .line 210
    array-length v3, v1

    .line 211
    if-nez v3, :cond_d

    .line 212
    .line 213
    return-void

    .line 214
    :cond_d
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 215
    .line 216
    .line 217
    move-result-wide v3

    .line 218
    iget-wide v7, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->lastFrameTimeNanos:J

    .line 219
    .line 220
    const-wide/16 v9, 0x0

    .line 221
    .line 222
    cmp-long v5, v7, v9

    .line 223
    .line 224
    if-nez v5, :cond_e

    .line 225
    .line 226
    move-wide v7, v9

    .line 227
    goto :goto_7

    .line 228
    :cond_e
    sub-long v7, v3, v7

    .line 229
    .line 230
    :goto_7
    iput-wide v3, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->lastFrameTimeNanos:J

    .line 231
    .line 232
    array-length v11, v1

    .line 233
    move v12, v2

    .line 234
    move v13, v12

    .line 235
    :goto_8
    if-ge v12, v11, :cond_10

    .line 236
    .line 237
    aget-object v2, v1, v12

    .line 238
    .line 239
    invoke-interface {v0, v2}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 240
    .line 241
    .line 242
    move-result v3

    .line 243
    invoke-interface {v0, v2}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 244
    .line 245
    .line 246
    move-result v4

    .line 247
    move-object v5, p1

    .line 248
    invoke-interface/range {v2 .. v8}, Lcom/facebook/react/views/text/internal/span/AnimatedEffectSpan;->onDraw(IILandroid/graphics/Canvas;Landroid/text/Layout;J)Z

    .line 249
    .line 250
    .line 251
    move-result p1

    .line 252
    if-eqz p1, :cond_f

    .line 253
    .line 254
    const/4 p1, 0x1

    .line 255
    move v13, p1

    .line 256
    :cond_f
    add-int/lit8 v12, v12, 0x1

    .line 257
    .line 258
    move-object p1, v5

    .line 259
    goto :goto_8

    .line 260
    :cond_10
    if-eqz v13, :cond_11

    .line 261
    .line 262
    invoke-virtual {p0}, Landroid/view/View;->postInvalidateOnAnimation()V

    .line 263
    .line 264
    .line 265
    return-void

    .line 266
    :cond_11
    iput-wide v9, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->lastFrameTimeNanos:J

    .line 267
    .line 268
    :cond_12
    return-void
.end method

.method public onFocusChanged(ZILandroid/graphics/Rect;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clickableSpans:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    if-nez p1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clearSelection()V

    .line 12
    .line 13
    .line 14
    :cond_0
    invoke-super {p0, p1, p2, p3}, Landroid/view/View;->onFocusChanged(ZILandroid/graphics/Rect;)V

    .line 15
    .line 16
    .line 17
    invoke-static {p0}, Lu63;->f(Landroid/view/View;)Lt0;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    if-eqz p0, :cond_1

    .line 22
    .line 23
    instance-of v0, p0, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;

    .line 24
    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    check-cast p0, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;

    .line 28
    .line 29
    invoke-virtual {p0, p1, p2, p3}, Ldp0;->onFocusChanged(ZILandroid/graphics/Rect;)V

    .line 30
    .line 31
    .line 32
    :cond_1
    return-void
.end method

.method public onLayout(ZIIII)V
    .locals 0

    .line 1
    return-void
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->isEnabled()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    invoke-super {p0, p1}, Landroid/view/View;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0

    .line 15
    :cond_0
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    const/4 v1, 0x3

    .line 20
    const-class v2, Lcom/facebook/react/views/text/internal/span/TouchableSpan;

    .line 21
    .line 22
    const/4 v3, 0x0

    .line 23
    if-ne v0, v1, :cond_6

    .line 24
    .line 25
    iget-object p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 26
    .line 27
    const/4 v1, 0x0

    .line 28
    if-eqz p1, :cond_1

    .line 29
    .line 30
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    if-eqz p1, :cond_1

    .line 35
    .line 36
    invoke-virtual {p1}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    goto :goto_0

    .line 41
    :cond_1
    move-object p1, v1

    .line 42
    :goto_0
    instance-of v4, p1, Landroid/text/Spanned;

    .line 43
    .line 44
    if-eqz v4, :cond_2

    .line 45
    .line 46
    check-cast p1, Landroid/text/Spanned;

    .line 47
    .line 48
    goto :goto_1

    .line 49
    :cond_2
    move-object p1, v1

    .line 50
    :goto_1
    const/4 v4, 0x0

    .line 51
    if-eqz p1, :cond_3

    .line 52
    .line 53
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    invoke-interface {p1, v4, v1, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    move-object v1, p1

    .line 62
    check-cast v1, [Lcom/facebook/react/views/text/internal/span/TouchableSpan;

    .line 63
    .line 64
    :cond_3
    if-nez v1, :cond_4

    .line 65
    .line 66
    new-array v1, v4, [Lcom/facebook/react/views/text/internal/span/TouchableSpan;

    .line 67
    .line 68
    :cond_4
    array-length p1, v1

    .line 69
    move v2, v4

    .line 70
    :goto_2
    if-ge v2, p1, :cond_5

    .line 71
    .line 72
    aget-object v5, v1, v2

    .line 73
    .line 74
    invoke-interface {v5, v0, v3, v3}, Lcom/facebook/react/views/text/internal/span/TouchableSpan;->onTouchEvent(IFF)Z

    .line 75
    .line 76
    .line 77
    add-int/lit8 v2, v2, 0x1

    .line 78
    .line 79
    goto :goto_2

    .line 80
    :cond_5
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clearSelection()V

    .line 81
    .line 82
    .line 83
    return v4

    .line 84
    :cond_6
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 85
    .line 86
    .line 87
    move-result v1

    .line 88
    float-to-int v1, v1

    .line 89
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 90
    .line 91
    .line 92
    move-result v4

    .line 93
    float-to-int v4, v4

    .line 94
    invoke-direct {p0, v1, v4, v2}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->getSpanInCoords(IILjava/lang/Class;)Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v2

    .line 98
    check-cast v2, Lcom/facebook/react/views/text/internal/span/TouchableSpan;

    .line 99
    .line 100
    const/4 v5, 0x1

    .line 101
    if-eqz v2, :cond_9

    .line 102
    .line 103
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 104
    .line 105
    .line 106
    move-result v6

    .line 107
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 108
    .line 109
    .line 110
    move-result v7

    .line 111
    int-to-float v7, v7

    .line 112
    sub-float/2addr v6, v7

    .line 113
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 114
    .line 115
    .line 116
    move-result v7

    .line 117
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 118
    .line 119
    .line 120
    move-result v8

    .line 121
    int-to-float v8, v8

    .line 122
    sub-float/2addr v7, v8

    .line 123
    iget-object v8, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 124
    .line 125
    if-eqz v8, :cond_7

    .line 126
    .line 127
    invoke-virtual {v8}, Lcom/facebook/react/views/text/PreparedLayout;->getVerticalOffset()F

    .line 128
    .line 129
    .line 130
    move-result v3

    .line 131
    :cond_7
    sub-float/2addr v7, v3

    .line 132
    invoke-interface {v2, v0, v6, v7}, Lcom/facebook/react/views/text/internal/span/TouchableSpan;->onTouchEvent(IFF)Z

    .line 133
    .line 134
    .line 135
    move-result v2

    .line 136
    if-eqz v2, :cond_9

    .line 137
    .line 138
    if-nez v0, :cond_8

    .line 139
    .line 140
    invoke-direct {p0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->findRootView()Lcom/facebook/react/uimanager/RootView;

    .line 141
    .line 142
    .line 143
    move-result-object v0

    .line 144
    if-eqz v0, :cond_8

    .line 145
    .line 146
    invoke-interface {v0, p0, p1}, Lcom/facebook/react/uimanager/RootView;->onChildStartedNativeGesture(Landroid/view/View;Landroid/view/MotionEvent;)V

    .line 147
    .line 148
    .line 149
    :cond_8
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 150
    .line 151
    .line 152
    return v5

    .line 153
    :cond_9
    iget-object v2, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clickableSpans:Ljava/util/List;

    .line 154
    .line 155
    invoke-interface {v2}, Ljava/util/List;->isEmpty()Z

    .line 156
    .line 157
    .line 158
    move-result v2

    .line 159
    if-eqz v2, :cond_a

    .line 160
    .line 161
    invoke-super {p0, p1}, Landroid/view/View;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 162
    .line 163
    .line 164
    move-result p0

    .line 165
    return p0

    .line 166
    :cond_a
    const-class v2, Landroid/text/style/ClickableSpan;

    .line 167
    .line 168
    invoke-direct {p0, v1, v4, v2}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->getSpanInCoords(IILjava/lang/Class;)Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object v1

    .line 172
    check-cast v1, Landroid/text/style/ClickableSpan;

    .line 173
    .line 174
    if-nez v1, :cond_b

    .line 175
    .line 176
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clearSelection()V

    .line 177
    .line 178
    .line 179
    invoke-super {p0, p1}, Landroid/view/View;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 180
    .line 181
    .line 182
    move-result p0

    .line 183
    return p0

    .line 184
    :cond_b
    if-ne v0, v5, :cond_c

    .line 185
    .line 186
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clearSelection()V

    .line 187
    .line 188
    .line 189
    instance-of p1, v1, Lcom/facebook/react/views/text/internal/span/ReactLinkSpan;

    .line 190
    .line 191
    if-nez p1, :cond_c

    .line 192
    .line 193
    invoke-virtual {v1, p0}, Landroid/text/style/ClickableSpan;->onClick(Landroid/view/View;)V

    .line 194
    .line 195
    .line 196
    :cond_c
    return v5
.end method

.method public onVisibilityChanged(Landroid/view/View;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1, p2}, Landroid/view/View;->onVisibilityChanged(Landroid/view/View;I)V

    .line 5
    .line 6
    .line 7
    if-eqz p2, :cond_0

    .line 8
    .line 9
    const-wide/16 p1, 0x0

    .line 10
    .line 11
    iput-wide p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->lastFrameTimeNanos:J

    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method public reactTagForTouch(FF)I
    .locals 1

    .line 1
    invoke-static {p1}, Lhj3;->b(F)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-static {p2}, Lhj3;->b(F)I

    .line 6
    .line 7
    .line 8
    move-result p2

    .line 9
    const-class v0, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;

    .line 10
    .line 11
    invoke-direct {p0, p1, p2, v0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->getSpanInCoords(IILjava/lang/Class;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    check-cast p1, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;

    .line 16
    .line 17
    if-eqz p1, :cond_1

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;->getFragmentIndex()I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    iget-object p2, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 24
    .line 25
    if-eqz p2, :cond_0

    .line 26
    .line 27
    invoke-virtual {p2}, Lcom/facebook/react/views/text/PreparedLayout;->getReactTags()[I

    .line 28
    .line 29
    .line 30
    move-result-object p2

    .line 31
    aget p1, p2, p1

    .line 32
    .line 33
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    goto :goto_0

    .line 38
    :cond_0
    const/4 p1, 0x0

    .line 39
    :goto_0
    if-eqz p1, :cond_1

    .line 40
    .line 41
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    return p0

    .line 46
    :cond_1
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    return p0
.end method

.method public final recycleView()V
    .locals 3

    .line 1
    invoke-static {p0}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->reset(Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/style/Overflow;->VISIBLE:Lcom/facebook/react/uimanager/style/Overflow;

    .line 5
    .line 6
    invoke-virtual {p0, v0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->setOverflow(Lcom/facebook/react/uimanager/style/Overflow;)V

    .line 7
    .line 8
    .line 9
    sget-object v0, Lvk0;->W:Lvk0;

    .line 10
    .line 11
    iput-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clickableSpans:Ljava/util/List;

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    iput-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 15
    .line 16
    iput-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionColor:Ljava/lang/Integer;

    .line 17
    .line 18
    const-wide/16 v1, 0x0

    .line 19
    .line 20
    iput-wide v1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->lastFrameTimeNanos:J

    .line 21
    .line 22
    invoke-virtual {p0, v0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->setPreparedLayout(Lcom/facebook/react/views/text/PreparedLayout;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final setOverflow(Lcom/facebook/react/uimanager/style/Overflow;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 5
    .line 6
    if-eq v0, p1, :cond_0

    .line 7
    .line 8
    iput-object p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->overflow:Lcom/facebook/react/uimanager/style/Overflow;

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method public final setPreparedLayout(Lcom/facebook/react/views/text/PreparedLayout;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_6

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    if-eqz p1, :cond_0

    .line 11
    .line 12
    sget-object v1, Lcom/facebook/react/views/text/PreparedLayoutTextView;->Companion:Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;

    .line 13
    .line 14
    invoke-static {v1, p1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;->access$maybeProxyStatefulSpans(Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;Lcom/facebook/react/views/text/PreparedLayout;)Lcom/facebook/react/views/text/PreparedLayout;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move-object p1, v0

    .line 20
    :goto_0
    iget-object v1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 21
    .line 22
    if-eqz v1, :cond_3

    .line 23
    .line 24
    if-eqz p1, :cond_2

    .line 25
    .line 26
    iget-object v2, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 27
    .line 28
    if-eqz v2, :cond_1

    .line 29
    .line 30
    invoke-virtual {v2}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    if-eqz v2, :cond_1

    .line 35
    .line 36
    invoke-virtual {v2}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    :cond_1
    invoke-static {v0}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-virtual {v2}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    invoke-virtual {v0, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    if-eqz v0, :cond_2

    .line 61
    .line 62
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    invoke-virtual {v1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->getStart()I

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    invoke-virtual {v1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->getEnd()I

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    invoke-virtual {v1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->getPath()Landroid/graphics/Path;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    invoke-virtual {v0, v2, v3, v1}, Landroid/text/Layout;->getSelectionPath(IILandroid/graphics/Path;)V

    .line 79
    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_2
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clearSelection()V

    .line 83
    .line 84
    .line 85
    :cond_3
    :goto_1
    if-eqz p1, :cond_4

    .line 86
    .line 87
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    if-eqz v0, :cond_4

    .line 92
    .line 93
    invoke-virtual {v0}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    if-eqz v0, :cond_4

    .line 98
    .line 99
    sget-object v1, Lcom/facebook/react/views/text/PreparedLayoutTextView;->Companion:Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;

    .line 100
    .line 101
    invoke-static {v1, v0}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;->access$filterClickableSpans(Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;Ljava/lang/CharSequence;)Ljava/util/List;

    .line 102
    .line 103
    .line 104
    move-result-object v0

    .line 105
    if-nez v0, :cond_5

    .line 106
    .line 107
    :cond_4
    sget-object v0, Lvk0;->W:Lvk0;

    .line 108
    .line 109
    :cond_5
    iput-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->clickableSpans:Ljava/util/List;

    .line 110
    .line 111
    iput-object p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 112
    .line 113
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 114
    .line 115
    .line 116
    :cond_6
    return-void
.end method

.method public final setSelection(II)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->preparedLayout:Lcom/facebook/react/views/text/PreparedLayout;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    invoke-virtual {v0}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-ltz p1, :cond_1

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-gt p2, v1, :cond_1

    .line 20
    .line 21
    if-ge p1, p2, :cond_1

    .line 22
    .line 23
    iget-object v1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 24
    .line 25
    if-nez v1, :cond_0

    .line 26
    .line 27
    new-instance v1, Landroid/graphics/Path;

    .line 28
    .line 29
    invoke-direct {v1}, Landroid/graphics/Path;-><init>()V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v0, p1, p2, v1}, Landroid/text/Layout;->getSelectionPath(IILandroid/graphics/Path;)V

    .line 33
    .line 34
    .line 35
    new-instance v0, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 36
    .line 37
    invoke-direct {v0, p1, p2, v1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;-><init>(IILandroid/graphics/Path;)V

    .line 38
    .line 39
    .line 40
    iput-object v0, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selection:Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    invoke-virtual {v1, p1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->setStart(I)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v1, p2}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->setEnd(I)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$TextSelection;->getPath()Landroid/graphics/Path;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    invoke-virtual {v0, p1, p2, v1}, Landroid/text/Layout;->getSelectionPath(IILandroid/graphics/Path;)V

    .line 54
    .line 55
    .line 56
    :goto_0
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :cond_1
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 61
    .line 62
    invoke-virtual {v0}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    const-string v1, ", end: "

    .line 71
    .line 72
    const-string v2, ", text length: "

    .line 73
    .line 74
    const-string v3, "setSelection start and end are not in valid range. start: "

    .line 75
    .line 76
    invoke-static {v3, v1, p1, p2, v2}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    invoke-direct {p0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    throw p0

    .line 91
    :cond_2
    const-string p0, "Required value was null."

    .line 92
    .line 93
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    return-void
.end method

.method public final setSelectionColor(Ljava/lang/Integer;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/text/PreparedLayoutTextView;->selectionColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-void
.end method

.method public shouldDelayChildPressedState()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

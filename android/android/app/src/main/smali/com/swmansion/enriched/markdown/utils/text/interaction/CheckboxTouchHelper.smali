.class public final Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private isEnabled:Z

.field private onCheckboxTap:Lkotlin/jvm/functions/Function3;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function3;"
        }
    .end annotation
.end field

.field private pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

.field private final textView:Landroid/widget/TextView;

.field private touchDownX:F

.field private touchDownY:F

.field private final touchSlop$delegate:Lkotlin/Lazy;


# direct methods
.method public constructor <init>(Landroid/widget/TextView;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->textView:Landroid/widget/TextView;

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->isEnabled:Z

    .line 11
    .line 12
    new-instance p1, Lia;

    .line 13
    .line 14
    const/16 v0, 0x8

    .line 15
    .line 16
    invoke-direct {p1, p0, v0}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 17
    .line 18
    .line 19
    new-instance v0, Lxt2;

    .line 20
    .line 21
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 22
    .line 23
    .line 24
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->touchSlop$delegate:Lkotlin/Lazy;

    .line 25
    .line 26
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;)I
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->touchSlop_delegate$lambda$0(Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final getTouchSlop()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->touchSlop$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Number;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method private final isExceedingSlop(Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget v1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->touchDownX:F

    .line 6
    .line 7
    sub-float/2addr v0, v1

    .line 8
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->getTouchSlop()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    int-to-float v1, v1

    .line 17
    cmpl-float v0, v0, v1

    .line 18
    .line 19
    if-gtz v0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    iget v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->touchDownY:F

    .line 26
    .line 27
    sub-float/2addr p1, v0

    .line 28
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 29
    .line 30
    .line 31
    move-result p1

    .line 32
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->getTouchSlop()I

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    int-to-float p0, p0

    .line 37
    cmpl-float p0, p1, p0

    .line 38
    .line 39
    if-gtz p0, :cond_0

    .line 40
    .line 41
    const/4 p0, 0x0

    .line 42
    return p0

    .line 43
    :cond_0
    const/4 p0, 0x1

    .line 44
    return p0
.end method

.method private static final touchSlop_delegate$lambda$0(Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-static {p0}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0
.end method


# virtual methods
.method public final getOnCheckboxTap()Lkotlin/jvm/functions/Function3;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function3;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->onCheckboxTap:Lkotlin/jvm/functions/Function3;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->isEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->isEnabled:Z

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return v1

    .line 10
    :cond_0
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v2, 0x1

    .line 15
    if-eqz v0, :cond_7

    .line 16
    .line 17
    const/4 v3, 0x0

    .line 18
    if-eq v0, v2, :cond_4

    .line 19
    .line 20
    const/4 v4, 0x2

    .line 21
    if-eq v0, v4, :cond_1

    .line 22
    .line 23
    const/4 p1, 0x3

    .line 24
    if-ne v0, p1, :cond_2

    .line 25
    .line 26
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 30
    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->isExceedingSlop(Landroid/view/MotionEvent;)Z

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    if-eqz p1, :cond_2

    .line 38
    .line 39
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 40
    .line 41
    :cond_2
    :goto_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 42
    .line 43
    if-eqz p0, :cond_3

    .line 44
    .line 45
    return v2

    .line 46
    :cond_3
    return v1

    .line 47
    :cond_4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 48
    .line 49
    if-nez v0, :cond_5

    .line 50
    .line 51
    return v1

    .line 52
    :cond_5
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 53
    .line 54
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->isExceedingSlop(Landroid/view/MotionEvent;)Z

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    if-nez p1, :cond_6

    .line 59
    .line 60
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->onCheckboxTap:Lkotlin/jvm/functions/Function3;

    .line 61
    .line 62
    if-eqz p0, :cond_6

    .line 63
    .line 64
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;->getTaskIndex()I

    .line 65
    .line 66
    .line 67
    move-result p1

    .line 68
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;->getChecked()Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 77
    .line 78
    .line 79
    move-result-object v1

    .line 80
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;->getItemText()Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    invoke-interface {p0, p1, v1, v0}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    :cond_6
    return v2

    .line 88
    :cond_7
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;

    .line 89
    .line 90
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->textView:Landroid/widget/TextView;

    .line 91
    .line 92
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 93
    .line 94
    .line 95
    move-result v4

    .line 96
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 97
    .line 98
    .line 99
    move-result v5

    .line 100
    invoke-virtual {v0, v3, v4, v5}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->hitTest(Landroid/widget/TextView;FF)Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    if-nez v0, :cond_8

    .line 105
    .line 106
    return v1

    .line 107
    :cond_8
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    iput v1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->touchDownX:F

    .line 112
    .line 113
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 114
    .line 115
    .line 116
    move-result p1

    .line 117
    iput p1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->touchDownY:F

    .line 118
    .line 119
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->pendingHit:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 120
    .line 121
    return v2
.end method

.method public final setEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->isEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setOnCheckboxTap(Lkotlin/jvm/functions/Function3;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function3;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->onCheckboxTap:Lkotlin/jvm/functions/Function3;

    .line 2
    .line 3
    return-void
.end method

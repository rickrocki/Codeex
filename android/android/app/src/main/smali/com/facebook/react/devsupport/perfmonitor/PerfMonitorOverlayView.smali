.class public final Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView$Companion;
    }
.end annotation


# static fields
.field private static final COLOR_OVERLAY_BORDER:I

.field public static final Companion:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView$Companion;

.field private static final ISSUE_ICON_SIZE:F

.field private static final TEXT_SIZE_ACCESSORY:F

.field private static final TEXT_SIZE_PRIMARY:F

.field private static final TYPEFACE_BOLD:Landroid/graphics/Typeface;


# instance fields
.field private final context:Landroid/content/Context;

.field private final dialog:Landroid/app/Dialog;

.field private issueCountLabel:Landroid/widget/TextView;

.field private issuesContainer:Landroid/widget/LinearLayout;

.field private final onButtonPress:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private statusIndicator:Landroid/widget/TextView;

.field private statusLabel:Landroid/widget/TextView;

.field private tooltipLabel:Landroid/widget/TextView;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->Companion:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView$Companion;

    .line 8
    .line 9
    const v0, -0x939394

    .line 10
    .line 11
    .line 12
    sput v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->COLOR_OVERLAY_BORDER:I

    .line 13
    .line 14
    const/high16 v0, 0x41400000    # 12.0f

    .line 15
    .line 16
    sput v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->TEXT_SIZE_PRIMARY:F

    .line 17
    .line 18
    const/high16 v0, 0x41200000    # 10.0f

    .line 19
    .line 20
    sput v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->TEXT_SIZE_ACCESSORY:F

    .line 21
    .line 22
    const/high16 v0, 0x41700000    # 15.0f

    .line 23
    .line 24
    sput v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->ISSUE_ICON_SIZE:F

    .line 25
    .line 26
    const-string v0, "sans-serif"

    .line 27
    .line 28
    const/4 v1, 0x1

    .line 29
    invoke-static {v0, v1}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    sput-object v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->TYPEFACE_BOLD:Landroid/graphics/Typeface;

    .line 34
    .line 35
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lsy0;",
            ")V"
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->onButtonPress:Lsy0;

    .line 13
    .line 14
    invoke-static {p1}, Lcom/facebook/react/uimanager/DisplayMetricsHolder;->initDisplayMetricsIfNotInitialized(Landroid/content/Context;)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->createToolbarDialog()Landroid/app/Dialog;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    iput-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dialog:Landroid/app/Dialog;

    .line 22
    .line 23
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->createToolbarDialog$lambda$6(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$dpToPx(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;F)F
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic b(FLandroid/app/Dialog;Landroid/view/View;Lhb3;)Lhb3;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->createAnchoredDialog$lambda$2$0(FLandroid/app/Dialog;Landroid/view/View;Lhb3;)Lhb3;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final createAnchoredDialog(FF)Landroid/app/Dialog;
    .locals 3

    .line 1
    new-instance v0, Landroid/app/Dialog;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 4
    .line 5
    sget v1, Lcom/facebook/react/R$style;->NoAnimationDialog:I

    .line 6
    .line 7
    invoke-direct {v0, p0, v1}, Landroid/app/Dialog;-><init>(Landroid/content/Context;I)V

    .line 8
    .line 9
    .line 10
    const/4 p0, 0x1

    .line 11
    invoke-virtual {v0, p0}, Landroid/app/Dialog;->requestWindowFeature(I)Z

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0}, Landroid/app/Dialog;->getWindow()Landroid/view/Window;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    const/4 v1, 0x0

    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    new-instance v2, Landroid/graphics/drawable/ColorDrawable;

    .line 22
    .line 23
    invoke-direct {v2, v1}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0, v2}, Landroid/view/Window;->setBackgroundDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 27
    .line 28
    .line 29
    :cond_0
    invoke-virtual {v0}, Landroid/app/Dialog;->getWindow()Landroid/view/Window;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    if-eqz p0, :cond_1

    .line 34
    .line 35
    const/4 v2, 0x0

    .line 36
    invoke-virtual {p0, v2}, Landroid/view/Window;->setDimAmount(F)V

    .line 37
    .line 38
    .line 39
    :cond_1
    invoke-virtual {v0, v1}, Landroid/app/Dialog;->setCancelable(Z)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0}, Landroid/app/Dialog;->getWindow()Landroid/view/Window;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    if-eqz p0, :cond_3

    .line 47
    .line 48
    invoke-virtual {p0}, Landroid/view/Window;->getAttributes()Landroid/view/WindowManager$LayoutParams;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    if-eqz v1, :cond_2

    .line 53
    .line 54
    const/4 v2, -0x2

    .line 55
    iput v2, v1, Landroid/view/WindowManager$LayoutParams;->width:I

    .line 56
    .line 57
    iput v2, v1, Landroid/view/WindowManager$LayoutParams;->height:I

    .line 58
    .line 59
    const v2, 0x800035

    .line 60
    .line 61
    .line 62
    iput v2, v1, Landroid/view/WindowManager$LayoutParams;->gravity:I

    .line 63
    .line 64
    float-to-int p1, p1

    .line 65
    iput p1, v1, Landroid/view/WindowManager$LayoutParams;->x:I

    .line 66
    .line 67
    float-to-int p1, p2

    .line 68
    iput p1, v1, Landroid/view/WindowManager$LayoutParams;->y:I

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_2
    const/4 v1, 0x0

    .line 72
    :goto_0
    invoke-virtual {p0, v1}, Landroid/view/Window;->setAttributes(Landroid/view/WindowManager$LayoutParams;)V

    .line 73
    .line 74
    .line 75
    :cond_3
    invoke-virtual {v0}, Landroid/app/Dialog;->getWindow()Landroid/view/Window;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    if-eqz p0, :cond_4

    .line 80
    .line 81
    invoke-virtual {p0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    if-eqz p0, :cond_4

    .line 86
    .line 87
    new-instance p1, La22;

    .line 88
    .line 89
    invoke-direct {p1, p2, v0}, La22;-><init>(FLandroid/app/Dialog;)V

    .line 90
    .line 91
    .line 92
    sget-object p2, Lu63;->a:Ljava/util/WeakHashMap;

    .line 93
    .line 94
    invoke-static {p0, p1}, Ln63;->c(Landroid/view/View;Lty1;)V

    .line 95
    .line 96
    .line 97
    :cond_4
    return-object v0
.end method

.method private static final createAnchoredDialog$lambda$2$0(FLandroid/app/Dialog;Landroid/view/View;Lhb3;)Lhb3;
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/16 v0, 0x207

    .line 8
    .line 9
    iget-object p3, p3, Lhb3;->a:Ldb3;

    .line 10
    .line 11
    invoke-virtual {p3, v0}, Ldb3;->h(I)Lhf1;

    .line 12
    .line 13
    .line 14
    move-result-object p3

    .line 15
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p2}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 19
    .line 20
    .line 21
    move-result-object p2

    .line 22
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    check-cast p2, Landroid/view/WindowManager$LayoutParams;

    .line 26
    .line 27
    iget p3, p3, Lhf1;->b:I

    .line 28
    .line 29
    float-to-int p0, p0

    .line 30
    add-int/2addr p3, p0

    .line 31
    iput p3, p2, Landroid/view/WindowManager$LayoutParams;->y:I

    .line 32
    .line 33
    invoke-virtual {p1}, Landroid/app/Dialog;->getWindow()Landroid/view/Window;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    if-eqz p0, :cond_0

    .line 38
    .line 39
    invoke-virtual {p0, p2}, Landroid/view/Window;->setAttributes(Landroid/view/WindowManager$LayoutParams;)V

    .line 40
    .line 41
    .line 42
    :cond_0
    sget-object p0, Lhb3;->b:Lhb3;

    .line 43
    .line 44
    return-object p0
.end method

.method private final createInnerLayout()Landroid/widget/LinearLayout;
    .locals 4

    .line 1
    new-instance v0, Landroid/widget/LinearLayout;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 4
    .line 5
    invoke-direct {v0, v1}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 10
    .line 11
    .line 12
    const/16 v2, 0x10

    .line 13
    .line 14
    invoke-virtual {v0, v2}, Landroid/widget/LinearLayout;->setGravity(I)V

    .line 15
    .line 16
    .line 17
    const/high16 v2, 0x41600000    # 14.0f

    .line 18
    .line 19
    invoke-direct {p0, v2}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    float-to-int v2, v2

    .line 24
    const/high16 v3, 0x40e00000    # 7.0f

    .line 25
    .line 26
    invoke-direct {p0, v3}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    float-to-int v3, v3

    .line 31
    invoke-virtual {v0, v2, v3, v2, v3}, Landroid/view/View;->setPadding(IIII)V

    .line 32
    .line 33
    .line 34
    new-instance v2, Landroid/widget/LinearLayout$LayoutParams;

    .line 35
    .line 36
    const/4 v3, -0x2

    .line 37
    invoke-direct {v2, v3, v3}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v0, v2}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 41
    .line 42
    .line 43
    new-instance v2, Landroid/graphics/drawable/GradientDrawable;

    .line 44
    .line 45
    invoke-direct {v2}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v2, v1}, Landroid/graphics/drawable/GradientDrawable;->setShape(I)V

    .line 49
    .line 50
    .line 51
    const/high16 v1, -0x1000000

    .line 52
    .line 53
    invoke-virtual {v2, v1}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 54
    .line 55
    .line 56
    const/high16 v1, 0x41680000    # 14.5f

    .line 57
    .line 58
    invoke-direct {p0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    invoke-virtual {v2, v1}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 63
    .line 64
    .line 65
    const/16 v1, 0x66

    .line 66
    .line 67
    invoke-virtual {v2, v1}, Landroid/graphics/drawable/GradientDrawable;->setAlpha(I)V

    .line 68
    .line 69
    .line 70
    const/high16 v1, 0x3f800000    # 1.0f

    .line 71
    .line 72
    invoke-direct {p0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    float-to-int v1, v1

    .line 77
    sget v3, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->COLOR_OVERLAY_BORDER:I

    .line 78
    .line 79
    invoke-virtual {v2, v1, v3}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v0, v2}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 83
    .line 84
    .line 85
    const/4 v1, 0x2

    .line 86
    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->setShowDividers(I)V

    .line 87
    .line 88
    .line 89
    new-instance v1, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView$createInnerLayout$1$2;

    .line 90
    .line 91
    invoke-direct {v1, p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView$createInnerLayout$1$2;-><init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->setDividerDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 95
    .line 96
    .line 97
    return-object v0
.end method

.method private final createToolbarDialog()Landroid/app/Dialog;
    .locals 11

    .line 1
    new-instance v0, Landroid/widget/TextView;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 4
    .line 5
    invoke-direct {v0, v1}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    const/high16 v1, 0x41400000    # 12.0f

    .line 9
    .line 10
    invoke-direct {p0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    float-to-int v2, v2

    .line 15
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setWidth(I)V

    .line 16
    .line 17
    .line 18
    invoke-direct {p0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    float-to-int v2, v2

    .line 23
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setHeight(I)V

    .line 24
    .line 25
    .line 26
    new-instance v2, Landroid/graphics/drawable/GradientDrawable;

    .line 27
    .line 28
    invoke-direct {v2}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 29
    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    invoke-virtual {v2, v3}, Landroid/graphics/drawable/GradientDrawable;->setShape(I)V

    .line 33
    .line 34
    .line 35
    const/high16 v4, -0x10000

    .line 36
    .line 37
    invoke-virtual {v2, v4}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v0, v2}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 41
    .line 42
    .line 43
    iput-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->statusIndicator:Landroid/widget/TextView;

    .line 44
    .line 45
    new-instance v0, Landroid/widget/LinearLayout;

    .line 46
    .line 47
    iget-object v2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 48
    .line 49
    invoke-direct {v0, v2}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v0, v3}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 53
    .line 54
    .line 55
    const/high16 v2, 0x40000000    # 2.0f

    .line 56
    .line 57
    invoke-direct {p0, v2}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    float-to-int v2, v2

    .line 62
    const/4 v4, 0x0

    .line 63
    invoke-virtual {v0, v2, v4, v4, v4}, Landroid/view/View;->setPadding(IIII)V

    .line 64
    .line 65
    .line 66
    new-instance v2, Landroid/widget/TextView;

    .line 67
    .line 68
    iget-object v5, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 69
    .line 70
    invoke-direct {v2, v5}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 71
    .line 72
    .line 73
    sget v5, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->TEXT_SIZE_PRIMARY:F

    .line 74
    .line 75
    invoke-virtual {v2, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 76
    .line 77
    .line 78
    const/4 v6, -0x1

    .line 79
    invoke-virtual {v2, v6}, Landroid/widget/TextView;->setTextColor(I)V

    .line 80
    .line 81
    .line 82
    sget-object v7, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->TYPEFACE_BOLD:Landroid/graphics/Typeface;

    .line 83
    .line 84
    invoke-virtual {v2, v7}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 85
    .line 86
    .line 87
    iput-object v2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->statusLabel:Landroid/widget/TextView;

    .line 88
    .line 89
    new-instance v2, Landroid/widget/TextView;

    .line 90
    .line 91
    iget-object v8, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 92
    .line 93
    invoke-direct {v2, v8}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 94
    .line 95
    .line 96
    sget v8, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->TEXT_SIZE_ACCESSORY:F

    .line 97
    .line 98
    invoke-virtual {v2, v8}, Landroid/widget/TextView;->setTextSize(F)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v2, v6}, Landroid/widget/TextView;->setTextColor(I)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v2, v7}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 105
    .line 106
    .line 107
    iput-object v2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->tooltipLabel:Landroid/widget/TextView;

    .line 108
    .line 109
    iget-object v2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->statusLabel:Landroid/widget/TextView;

    .line 110
    .line 111
    const/4 v8, 0x0

    .line 112
    if-eqz v2, :cond_7

    .line 113
    .line 114
    invoke-virtual {v0, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 115
    .line 116
    .line 117
    iget-object v2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->tooltipLabel:Landroid/widget/TextView;

    .line 118
    .line 119
    if-eqz v2, :cond_6

    .line 120
    .line 121
    invoke-virtual {v0, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 122
    .line 123
    .line 124
    new-instance v2, Landroid/widget/LinearLayout;

    .line 125
    .line 126
    iget-object v9, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 127
    .line 128
    invoke-direct {v2, v9}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 129
    .line 130
    .line 131
    const/high16 v9, 0x41000000    # 8.0f

    .line 132
    .line 133
    invoke-direct {p0, v9}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 134
    .line 135
    .line 136
    move-result v9

    .line 137
    float-to-int v9, v9

    .line 138
    invoke-virtual {v2, v9, v4, v4, v4}, Landroid/view/View;->setPadding(IIII)V

    .line 139
    .line 140
    .line 141
    const/16 v9, 0x8

    .line 142
    .line 143
    invoke-virtual {v2, v9}, Landroid/view/View;->setVisibility(I)V

    .line 144
    .line 145
    .line 146
    iput-object v2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->issuesContainer:Landroid/widget/LinearLayout;

    .line 147
    .line 148
    new-instance v2, Landroid/widget/TextView;

    .line 149
    .line 150
    iget-object v10, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 151
    .line 152
    invoke-direct {v2, v10}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {v2, v5}, Landroid/widget/TextView;->setTextSize(F)V

    .line 156
    .line 157
    .line 158
    invoke-virtual {v2, v6}, Landroid/widget/TextView;->setTextColor(I)V

    .line 159
    .line 160
    .line 161
    invoke-virtual {v2, v7}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 162
    .line 163
    .line 164
    invoke-virtual {v2}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 165
    .line 166
    .line 167
    move-result-object v5

    .line 168
    sget v6, Lcom/facebook/react/R$drawable;->ic_perf_issue:I

    .line 169
    .line 170
    invoke-virtual {v5, v6}, Landroid/content/Context;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 171
    .line 172
    .line 173
    move-result-object v5

    .line 174
    if-eqz v5, :cond_0

    .line 175
    .line 176
    sget v6, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->ISSUE_ICON_SIZE:F

    .line 177
    .line 178
    invoke-direct {p0, v6}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 179
    .line 180
    .line 181
    move-result v7

    .line 182
    float-to-int v7, v7

    .line 183
    invoke-direct {p0, v6}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 184
    .line 185
    .line 186
    move-result v6

    .line 187
    float-to-int v6, v6

    .line 188
    add-int/2addr v6, v3

    .line 189
    invoke-virtual {v5, v4, v3, v7, v6}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 190
    .line 191
    .line 192
    goto :goto_0

    .line 193
    :cond_0
    move-object v5, v8

    .line 194
    :goto_0
    invoke-virtual {v2, v5, v8, v8, v8}, Landroid/widget/TextView;->setCompoundDrawables(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;)V

    .line 195
    .line 196
    .line 197
    const/high16 v3, 0x40c00000    # 6.0f

    .line 198
    .line 199
    invoke-direct {p0, v3}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 200
    .line 201
    .line 202
    move-result v3

    .line 203
    float-to-int v3, v3

    .line 204
    invoke-virtual {v2, v3}, Landroid/widget/TextView;->setCompoundDrawablePadding(I)V

    .line 205
    .line 206
    .line 207
    iput-object v2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->issueCountLabel:Landroid/widget/TextView;

    .line 208
    .line 209
    iget-object v3, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->issuesContainer:Landroid/widget/LinearLayout;

    .line 210
    .line 211
    const-string v4, "issuesContainer"

    .line 212
    .line 213
    if-eqz v3, :cond_5

    .line 214
    .line 215
    invoke-virtual {v3, v2}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 216
    .line 217
    .line 218
    invoke-direct {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->createInnerLayout()Landroid/widget/LinearLayout;

    .line 219
    .line 220
    .line 221
    move-result-object v2

    .line 222
    new-instance v3, Lyz;

    .line 223
    .line 224
    const/4 v5, 0x3

    .line 225
    invoke-direct {v3, p0, v5}, Lyz;-><init>(Ljava/lang/Object;B)V

    .line 226
    .line 227
    .line 228
    invoke-virtual {v2, v3}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 229
    .line 230
    .line 231
    iget-object v3, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->statusIndicator:Landroid/widget/TextView;

    .line 232
    .line 233
    if-eqz v3, :cond_4

    .line 234
    .line 235
    invoke-virtual {v2, v3}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 236
    .line 237
    .line 238
    invoke-virtual {v2, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 239
    .line 240
    .line 241
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->issuesContainer:Landroid/widget/LinearLayout;

    .line 242
    .line 243
    if-eqz v0, :cond_3

    .line 244
    .line 245
    invoke-virtual {v2, v0}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 246
    .line 247
    .line 248
    invoke-direct {p0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 249
    .line 250
    .line 251
    move-result v0

    .line 252
    invoke-direct {p0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dpToPx(F)F

    .line 253
    .line 254
    .line 255
    move-result v1

    .line 256
    invoke-direct {p0, v0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->createAnchoredDialog(FF)Landroid/app/Dialog;

    .line 257
    .line 258
    .line 259
    move-result-object p0

    .line 260
    invoke-virtual {p0, v2}, Landroid/app/Dialog;->setContentView(Landroid/view/View;)V

    .line 261
    .line 262
    .line 263
    invoke-virtual {p0}, Landroid/app/Dialog;->getWindow()Landroid/view/Window;

    .line 264
    .line 265
    .line 266
    move-result-object v0

    .line 267
    if-eqz v0, :cond_2

    .line 268
    .line 269
    invoke-virtual {v0}, Landroid/view/Window;->getAttributes()Landroid/view/WindowManager$LayoutParams;

    .line 270
    .line 271
    .line 272
    move-result-object v1

    .line 273
    if-eqz v1, :cond_1

    .line 274
    .line 275
    iget v2, v1, Landroid/view/WindowManager$LayoutParams;->flags:I

    .line 276
    .line 277
    or-int/2addr v2, v9

    .line 278
    iput v2, v1, Landroid/view/WindowManager$LayoutParams;->flags:I

    .line 279
    .line 280
    move-object v8, v1

    .line 281
    :cond_1
    invoke-virtual {v0, v8}, Landroid/view/Window;->setAttributes(Landroid/view/WindowManager$LayoutParams;)V

    .line 282
    .line 283
    .line 284
    :cond_2
    return-object p0

    .line 285
    :cond_3
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    throw v8

    .line 289
    :cond_4
    const-string p0, "statusIndicator"

    .line 290
    .line 291
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 292
    .line 293
    .line 294
    throw v8

    .line 295
    :cond_5
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 296
    .line 297
    .line 298
    throw v8

    .line 299
    :cond_6
    const-string p0, "tooltipLabel"

    .line 300
    .line 301
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 302
    .line 303
    .line 304
    throw v8

    .line 305
    :cond_7
    const-string p0, "statusLabel"

    .line 306
    .line 307
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 308
    .line 309
    .line 310
    throw v8
.end method

.method private static final createToolbarDialog$lambda$6(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;Landroid/view/View;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->onButtonPress:Lsy0;

    .line 2
    .line 3
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final dpToPx(F)F
    .locals 0

    .line 1
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method


# virtual methods
.method public final hide()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dialog:Landroid/app/Dialog;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/app/Dialog;->hide()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final show()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dialog:Landroid/app/Dialog;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/app/Dialog;->show()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final updatePerfIssueCount(I)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->issueCountLabel:Landroid/widget/TextView;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_2

    .line 5
    .line 6
    invoke-static {p1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v2

    .line 10
    invoke-virtual {v0, v2}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->issuesContainer:Landroid/widget/LinearLayout;

    .line 14
    .line 15
    if-eqz p0, :cond_1

    .line 16
    .line 17
    if-nez p1, :cond_0

    .line 18
    .line 19
    const/16 p1, 0x8

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p1, 0x0

    .line 23
    :goto_0
    invoke-virtual {p0, p1}, Landroid/view/View;->setVisibility(I)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_1
    const-string p0, "issuesContainer"

    .line 28
    .line 29
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    throw v1

    .line 33
    :cond_2
    const-string p0, "issueCountLabel"

    .line 34
    .line 35
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    throw v1
.end method

.method public final updateRecordingState(Lcom/facebook/react/devsupport/inspector/TracingState;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/devsupport/inspector/TracingState;->ENABLED_IN_CDP_MODE:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 5
    .line 6
    if-ne p1, v0, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dialog:Landroid/app/Dialog;

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/app/Dialog;->hide()V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    sget-object v0, Lcom/facebook/react/devsupport/inspector/TracingState;->ENABLED_IN_BACKGROUND_MODE:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 15
    .line 16
    iget-object v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->statusIndicator:Landroid/widget/TextView;

    .line 17
    .line 18
    const-string v2, "android.hardware.touchscreen"

    .line 19
    .line 20
    const-string v3, "tooltipLabel"

    .line 21
    .line 22
    const-string v4, "statusLabel"

    .line 23
    .line 24
    const-string v5, "statusIndicator"

    .line 25
    .line 26
    const/4 v6, 0x0

    .line 27
    if-ne p1, v0, :cond_5

    .line 28
    .line 29
    if-eqz v1, :cond_4

    .line 30
    .line 31
    invoke-virtual {v1}, Landroid/view/View;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    check-cast p1, Landroid/graphics/drawable/GradientDrawable;

    .line 39
    .line 40
    const/high16 v0, -0x10000

    .line 41
    .line 42
    invoke-virtual {p1, v0}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 43
    .line 44
    .line 45
    iget-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->statusLabel:Landroid/widget/TextView;

    .line 46
    .line 47
    if-eqz p1, :cond_3

    .line 48
    .line 49
    const-string v0, "Profiling Active"

    .line 50
    .line 51
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 52
    .line 53
    .line 54
    iget-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->tooltipLabel:Landroid/widget/TextView;

    .line 55
    .line 56
    if-eqz p1, :cond_2

    .line 57
    .line 58
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 59
    .line 60
    invoke-virtual {v0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    invoke-virtual {v0, v2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    if-eqz v0, :cond_1

    .line 69
    .line 70
    const-string v0, "Tap to open"

    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_1
    const-string v0, "Press \u2630 to open"

    .line 74
    .line 75
    :goto_0
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 76
    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_2
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    throw v6

    .line 83
    :cond_3
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    throw v6

    .line 87
    :cond_4
    invoke-static {v5}, Lag1;->j(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    throw v6

    .line 91
    :cond_5
    if-eqz v1, :cond_9

    .line 92
    .line 93
    invoke-virtual {v1}, Landroid/view/View;->getBackground()Landroid/graphics/drawable/Drawable;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    check-cast p1, Landroid/graphics/drawable/GradientDrawable;

    .line 101
    .line 102
    const v0, -0x777778

    .line 103
    .line 104
    .line 105
    invoke-virtual {p1, v0}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 106
    .line 107
    .line 108
    iget-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->statusLabel:Landroid/widget/TextView;

    .line 109
    .line 110
    if-eqz p1, :cond_8

    .line 111
    .line 112
    const-string v0, "Profiling Stopped"

    .line 113
    .line 114
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 115
    .line 116
    .line 117
    iget-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->tooltipLabel:Landroid/widget/TextView;

    .line 118
    .line 119
    if-eqz p1, :cond_7

    .line 120
    .line 121
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->context:Landroid/content/Context;

    .line 122
    .line 123
    invoke-virtual {v0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    invoke-virtual {v0, v2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 128
    .line 129
    .line 130
    move-result v0

    .line 131
    if-eqz v0, :cond_6

    .line 132
    .line 133
    const-string v0, "Tap to restart"

    .line 134
    .line 135
    goto :goto_1

    .line 136
    :cond_6
    const-string v0, "Press \u2630 to restart"

    .line 137
    .line 138
    :goto_1
    invoke-virtual {p1, v0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 139
    .line 140
    .line 141
    :goto_2
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->dialog:Landroid/app/Dialog;

    .line 142
    .line 143
    invoke-virtual {p0}, Landroid/app/Dialog;->show()V

    .line 144
    .line 145
    .line 146
    return-void

    .line 147
    :cond_7
    invoke-static {v3}, Lag1;->j(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    throw v6

    .line 151
    :cond_8
    invoke-static {v4}, Lag1;->j(Ljava/lang/String;)V

    .line 152
    .line 153
    .line 154
    throw v6

    .line 155
    :cond_9
    invoke-static {v5}, Lag1;->j(Ljava/lang/String;)V

    .line 156
    .line 157
    .line 158
    throw v6
.end method

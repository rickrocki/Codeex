.class public final Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final resetDelegate(Landroid/view/View;ZI)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;-><init>(Landroid/view/View;ZI)V

    .line 7
    .line 8
    .line 9
    invoke-static {p1, p0}, Lu63;->m(Landroid/view/View;Lt0;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final setDelegate(Landroid/view/View;ZI)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Lu63;->g(Landroid/view/View;)Landroid/view/View$AccessibilityDelegate;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    sget p0, Lcom/facebook/react/R$id;->accessibility_role:I

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    if-nez p0, :cond_1

    .line 18
    .line 19
    sget p0, Lcom/facebook/react/R$id;->accessibility_state:I

    .line 20
    .line 21
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    if-nez p0, :cond_1

    .line 26
    .line 27
    sget p0, Lcom/facebook/react/R$id;->accessibility_actions:I

    .line 28
    .line 29
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    if-nez p0, :cond_1

    .line 34
    .line 35
    sget p0, Lcom/facebook/react/R$id;->react_test_id:I

    .line 36
    .line 37
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    if-nez p0, :cond_1

    .line 42
    .line 43
    sget p0, Lcom/facebook/react/R$id;->accessibility_collection_item:I

    .line 44
    .line 45
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    if-nez p0, :cond_1

    .line 50
    .line 51
    sget p0, Lcom/facebook/react/R$id;->accessibility_links:I

    .line 52
    .line 53
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    if-nez p0, :cond_1

    .line 58
    .line 59
    sget p0, Lcom/facebook/react/R$id;->role:I

    .line 60
    .line 61
    invoke-virtual {p1, p0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    if-nez p0, :cond_1

    .line 66
    .line 67
    return-void

    .line 68
    :cond_1
    new-instance p0, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;

    .line 69
    .line 70
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/views/text/ReactTextViewAccessibilityDelegate;-><init>(Landroid/view/View;ZI)V

    .line 71
    .line 72
    .line 73
    invoke-static {p1, p0}, Lu63;->m(Landroid/view/View;Lt0;)V

    .line 74
    .line 75
    .line 76
    return-void
.end method

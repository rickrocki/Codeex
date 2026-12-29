.class public final Lcom/facebook/react/uimanager/MeasureSpecAssertions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/MeasureSpecAssertions;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/MeasureSpecAssertions;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/MeasureSpecAssertions;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/MeasureSpecAssertions;->INSTANCE:Lcom/facebook/react/uimanager/MeasureSpecAssertions;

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

.method public static final assertExplicitMeasureSpec(II)V
    .locals 0

    .line 1
    invoke-static {p0}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    if-eqz p1, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    const-string p0, "A catalyst view must have an explicit width and height given to it. This should normally happen as part of the standard catalyst UI framework."

    .line 15
    .line 16
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

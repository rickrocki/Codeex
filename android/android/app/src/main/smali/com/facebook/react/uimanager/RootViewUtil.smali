.class public final Lcom/facebook/react/uimanager/RootViewUtil;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/RootViewUtil;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/RootViewUtil;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/RootViewUtil;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/RootViewUtil;->INSTANCE:Lcom/facebook/react/uimanager/RootViewUtil;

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

.method public static final getRootView(Landroid/view/View;)Lcom/facebook/react/uimanager/RootView;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :goto_0
    instance-of v0, p0, Lcom/facebook/react/uimanager/RootView;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    check-cast p0, Lcom/facebook/react/uimanager/RootView;

    .line 9
    .line 10
    return-object p0

    .line 11
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    if-nez p0, :cond_1

    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return-object p0

    .line 19
    :cond_1
    instance-of v0, p0, Landroid/view/View;

    .line 20
    .line 21
    invoke-static {v0}, Ldv3;->a(Z)V

    .line 22
    .line 23
    .line 24
    check-cast p0, Landroid/view/View;

    .line 25
    .line 26
    goto :goto_0
.end method

.method public static final getViewportOffset(Landroid/view/View;)Landroid/graphics/Point;
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x2

    .line 5
    new-array v0, v0, [I

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Landroid/view/View;->getLocationInWindow([I)V

    .line 8
    .line 9
    .line 10
    invoke-static {}, Lcom/facebook/react/views/view/WindowUtilKt;->isEdgeToEdgeFeatureFlagOn()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    const/4 v2, 0x1

    .line 15
    const/4 v3, 0x0

    .line 16
    if-nez v1, :cond_0

    .line 17
    .line 18
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 19
    .line 20
    invoke-static {p0}, Lo63;->a(Landroid/view/View;)Lhb3;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    if-eqz p0, :cond_0

    .line 25
    .line 26
    const/16 v1, 0x81

    .line 27
    .line 28
    iget-object p0, p0, Lhb3;->a:Ldb3;

    .line 29
    .line 30
    invoke-virtual {p0, v1}, Ldb3;->h(I)Lhf1;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    aget v1, v0, v3

    .line 38
    .line 39
    iget v4, p0, Lhf1;->a:I

    .line 40
    .line 41
    sub-int/2addr v1, v4

    .line 42
    aput v1, v0, v3

    .line 43
    .line 44
    aget v1, v0, v2

    .line 45
    .line 46
    iget p0, p0, Lhf1;->b:I

    .line 47
    .line 48
    sub-int/2addr v1, p0

    .line 49
    aput v1, v0, v2

    .line 50
    .line 51
    :cond_0
    new-instance p0, Landroid/graphics/Point;

    .line 52
    .line 53
    aget v1, v0, v3

    .line 54
    .line 55
    aget v0, v0, v2

    .line 56
    .line 57
    invoke-direct {p0, v1, v0}, Landroid/graphics/Point;-><init>(II)V

    .line 58
    .line 59
    .line 60
    return-object p0
.end method

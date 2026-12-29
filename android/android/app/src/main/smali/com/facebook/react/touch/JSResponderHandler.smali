.class public final Lcom/facebook/react/touch/JSResponderHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/touch/OnInterceptTouchEventListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/touch/JSResponderHandler$Companion;
    }
.end annotation


# static fields
.field private static final Companion:Lcom/facebook/react/touch/JSResponderHandler$Companion;

.field private static final JS_RESPONDER_UNSET:I = -0x1


# instance fields
.field private volatile currentJSResponder:I

.field private viewParentBlockingNativeResponder:Landroid/view/ViewParent;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/touch/JSResponderHandler$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/touch/JSResponderHandler$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/touch/JSResponderHandler;->Companion:Lcom/facebook/react/touch/JSResponderHandler$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x1

    .line 5
    iput v0, p0, Lcom/facebook/react/touch/JSResponderHandler;->currentJSResponder:I

    .line 6
    .line 7
    return-void
.end method

.method private final maybeUnblockNativeResponder()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/touch/JSResponderHandler;->viewParentBlockingNativeResponder:Landroid/view/ViewParent;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    invoke-interface {v0, v1}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 7
    .line 8
    .line 9
    :cond_0
    const/4 v0, 0x0

    .line 10
    iput-object v0, p0, Lcom/facebook/react/touch/JSResponderHandler;->viewParentBlockingNativeResponder:Landroid/view/ViewParent;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final clearJSResponder()V
    .locals 1

    .line 1
    const/4 v0, -0x1

    .line 2
    iput v0, p0, Lcom/facebook/react/touch/JSResponderHandler;->currentJSResponder:I

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/facebook/react/touch/JSResponderHandler;->maybeUnblockNativeResponder()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onInterceptTouchEvent(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget p0, p0, Lcom/facebook/react/touch/JSResponderHandler;->currentJSResponder:I

    .line 8
    .line 9
    const/4 v0, -0x1

    .line 10
    const/4 v1, 0x0

    .line 11
    if-eq p0, v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p2}, Landroid/view/MotionEvent;->getAction()I

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    const/4 v0, 0x1

    .line 18
    if-eq p2, v0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-ne p1, p0, :cond_0

    .line 25
    .line 26
    return v0

    .line 27
    :cond_0
    return v1
.end method

.method public final setJSResponder(ILandroid/view/ViewParent;)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/facebook/react/touch/JSResponderHandler;->currentJSResponder:I

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/facebook/react/touch/JSResponderHandler;->maybeUnblockNativeResponder()V

    .line 4
    .line 5
    .line 6
    if-eqz p2, :cond_0

    .line 7
    .line 8
    const/4 p1, 0x1

    .line 9
    invoke-interface {p2, p1}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 10
    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/touch/JSResponderHandler;->viewParentBlockingNativeResponder:Landroid/view/ViewParent;

    .line 13
    .line 14
    :cond_0
    return-void
.end method

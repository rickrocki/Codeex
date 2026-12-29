.class public final Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private mInsets:Landroid/view/WindowInsets;

.field private mRootInsets:Landroid/view/WindowInsets;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final clear()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->mInsets:Landroid/view/WindowInsets;

    .line 3
    .line 4
    iput-object v0, p0, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->mRootInsets:Landroid/view/WindowInsets;

    .line 5
    .line 6
    return-void
.end method

.method public final get(Landroid/view/View;)Landroid/view/WindowInsets;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->mInsets:Landroid/view/WindowInsets;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-object v1

    .line 10
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getRootWindowInsets()Landroid/view/WindowInsets;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    iget-object p0, p0, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->mRootInsets:Landroid/view/WindowInsets;

    .line 15
    .line 16
    invoke-static {p1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-eqz p0, :cond_1

    .line 21
    .line 22
    return-object v0

    .line 23
    :cond_1
    return-object v1
.end method

.method public final update(Landroid/view/View;Landroid/view/WindowInsets;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->mInsets:Landroid/view/WindowInsets;

    .line 5
    .line 6
    invoke-virtual {p1}, Landroid/view/View;->getRootWindowInsets()Landroid/view/WindowInsets;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iput-object p1, p0, Lcom/th3rdwave/safeareacontext/DispatchedWindowInsets;->mRootInsets:Landroid/view/WindowInsets;

    .line 11
    .line 12
    return-void
.end method

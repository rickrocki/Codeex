.class public final Lc10;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/animation/Animator$AnimatorListener;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;

.field public final synthetic c:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/core/Promise;Landroid/animation/ValueAnimator;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lc10;->a:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lc10;->b:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Lc10;->c:Ljava/lang/Object;

    .line 10
    .line 11
    return-void
.end method

.method public constructor <init>(Le10;Ld10;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lc10;->a:B

    .line 12
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lc10;->c:Ljava/lang/Object;

    iput-object p2, p0, Lc10;->b:Ljava/lang/Object;

    return-void
.end method

.method private final a(Landroid/animation/Animator;)V
    .locals 0

    .line 1
    return-void
.end method

.method private final b(Landroid/animation/Animator;)V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public final onAnimationCancel(Landroid/animation/Animator;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lc10;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    new-instance p1, Ljava/lang/Error;

    .line 10
    .line 11
    const-string v0, "The Zoom animation was canceled!"

    .line 12
    .line 13
    invoke-direct {p1, v0}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    iget-object p0, p0, Lc10;->b:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Lcom/margelo/nitro/core/Promise;

    .line 19
    .line 20
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/core/Promise;->reject(Ljava/lang/Throwable;)V

    .line 21
    .line 22
    .line 23
    :pswitch_0
    return-void

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final onAnimationEnd(Landroid/animation/Animator;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lc10;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    iget-object p1, p0, Lc10;->c:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p1, Landroid/animation/ValueAnimator;

    .line 12
    .line 13
    invoke-virtual {p1}, Landroid/animation/ValueAnimator;->isRunning()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p1}, Landroid/animation/ValueAnimator;->isStarted()Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    invoke-virtual {p1}, Landroid/animation/ValueAnimator;->getAnimatedFraction()F

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    const/high16 v0, 0x3f800000    # 1.0f

    .line 30
    .line 31
    cmpg-float p1, p1, v0

    .line 32
    .line 33
    if-nez p1, :cond_1

    .line 34
    .line 35
    :cond_0
    iget-object p0, p0, Lc10;->b:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p0, Lcom/margelo/nitro/core/Promise;

    .line 38
    .line 39
    sget-object p1, Ln13;->a:Ln13;

    .line 40
    .line 41
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    :cond_1
    :pswitch_0
    return-void

    .line 45
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final onAnimationRepeat(Landroid/animation/Animator;)V
    .locals 4

    .line 1
    iget-byte v0, p0, Lc10;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :pswitch_0
    iget-object v0, p0, Lc10;->c:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Le10;

    .line 13
    .line 14
    iget-object p0, p0, Lc10;->b:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p0, Ld10;

    .line 17
    .line 18
    const/high16 v1, 0x3f800000    # 1.0f

    .line 19
    .line 20
    const/4 v2, 0x1

    .line 21
    invoke-virtual {v0, v1, p0, v2}, Le10;->a(FLd10;Z)V

    .line 22
    .line 23
    .line 24
    iget v3, p0, Ld10;->e:F

    .line 25
    .line 26
    iput v3, p0, Ld10;->k:F

    .line 27
    .line 28
    iget v3, p0, Ld10;->f:F

    .line 29
    .line 30
    iput v3, p0, Ld10;->l:F

    .line 31
    .line 32
    iget v3, p0, Ld10;->g:F

    .line 33
    .line 34
    iput v3, p0, Ld10;->m:F

    .line 35
    .line 36
    iget v3, p0, Ld10;->j:I

    .line 37
    .line 38
    add-int/2addr v3, v2

    .line 39
    iget-object v2, p0, Ld10;->i:[I

    .line 40
    .line 41
    array-length v2, v2

    .line 42
    rem-int/2addr v3, v2

    .line 43
    invoke-virtual {p0, v3}, Ld10;->a(I)V

    .line 44
    .line 45
    .line 46
    iget-boolean v2, v0, Le10;->b0:Z

    .line 47
    .line 48
    if-eqz v2, :cond_0

    .line 49
    .line 50
    const/4 v1, 0x0

    .line 51
    iput-boolean v1, v0, Le10;->b0:Z

    .line 52
    .line 53
    invoke-virtual {p1}, Landroid/animation/Animator;->cancel()V

    .line 54
    .line 55
    .line 56
    const-wide/16 v2, 0x534

    .line 57
    .line 58
    invoke-virtual {p1, v2, v3}, Landroid/animation/Animator;->setDuration(J)Landroid/animation/Animator;

    .line 59
    .line 60
    .line 61
    invoke-virtual {p1}, Landroid/animation/Animator;->start()V

    .line 62
    .line 63
    .line 64
    iget-boolean p1, p0, Ld10;->n:Z

    .line 65
    .line 66
    if-eqz p1, :cond_1

    .line 67
    .line 68
    iput-boolean v1, p0, Ld10;->n:Z

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_0
    iget p0, v0, Le10;->a0:F

    .line 72
    .line 73
    add-float/2addr p0, v1

    .line 74
    iput p0, v0, Le10;->a0:F

    .line 75
    .line 76
    :cond_1
    :goto_0
    return-void

    .line 77
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final onAnimationStart(Landroid/animation/Animator;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lc10;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :pswitch_0
    iget-object p0, p0, Lc10;->c:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Le10;

    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    iput p1, p0, Le10;->a0:F

    .line 16
    .line 17
    return-void

    .line 18
    nop

    .line 19
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

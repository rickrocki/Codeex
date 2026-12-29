.class public final Lx63;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final w:Lw63;


# instance fields
.field public a:B

.field public b:I

.field public c:I

.field public d:[F

.field public e:[F

.field public f:[F

.field public g:[F

.field public h:[I

.field public i:[I

.field public j:[I

.field public k:I

.field public l:Landroid/view/VelocityTracker;

.field public final m:F

.field public n:F

.field public final o:I

.field public p:B

.field public final q:Landroid/widget/OverScroller;

.field public final r:Ldi0;

.field public s:Landroid/view/View;

.field public t:Z

.field public final u:Lei0;

.field public final v:Ln4;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lw63;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lx63;->w:Lw63;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lei0;Ldi0;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x1

    .line 5
    iput v0, p0, Lx63;->c:I

    .line 6
    .line 7
    new-instance v0, Ln4;

    .line 8
    .line 9
    const/16 v1, 0x15

    .line 10
    .line 11
    invoke-direct {v0, p0, v1}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 12
    .line 13
    .line 14
    iput-object v0, p0, Lx63;->v:Ln4;

    .line 15
    .line 16
    iput-object p2, p0, Lx63;->u:Lei0;

    .line 17
    .line 18
    iput-object p3, p0, Lx63;->r:Ldi0;

    .line 19
    .line 20
    invoke-static {p1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 25
    .line 26
    .line 27
    move-result-object p3

    .line 28
    invoke-virtual {p3}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 29
    .line 30
    .line 31
    move-result-object p3

    .line 32
    iget p3, p3, Landroid/util/DisplayMetrics;->density:F

    .line 33
    .line 34
    const/high16 v0, 0x41a00000    # 20.0f

    .line 35
    .line 36
    mul-float/2addr p3, v0

    .line 37
    const/high16 v0, 0x3f000000    # 0.5f

    .line 38
    .line 39
    add-float/2addr p3, v0

    .line 40
    float-to-int p3, p3

    .line 41
    iput p3, p0, Lx63;->o:I

    .line 42
    .line 43
    invoke-virtual {p2}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 44
    .line 45
    .line 46
    move-result p3

    .line 47
    iput p3, p0, Lx63;->b:I

    .line 48
    .line 49
    invoke-virtual {p2}, Landroid/view/ViewConfiguration;->getScaledMaximumFlingVelocity()I

    .line 50
    .line 51
    .line 52
    move-result p3

    .line 53
    int-to-float p3, p3

    .line 54
    iput p3, p0, Lx63;->m:F

    .line 55
    .line 56
    invoke-virtual {p2}, Landroid/view/ViewConfiguration;->getScaledMinimumFlingVelocity()I

    .line 57
    .line 58
    .line 59
    move-result p2

    .line 60
    int-to-float p2, p2

    .line 61
    iput p2, p0, Lx63;->n:F

    .line 62
    .line 63
    new-instance p2, Landroid/widget/OverScroller;

    .line 64
    .line 65
    sget-object p3, Lx63;->w:Lw63;

    .line 66
    .line 67
    invoke-direct {p2, p1, p3}, Landroid/widget/OverScroller;-><init>(Landroid/content/Context;Landroid/view/animation/Interpolator;)V

    .line 68
    .line 69
    .line 70
    iput-object p2, p0, Lx63;->q:Landroid/widget/OverScroller;

    .line 71
    .line 72
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 2

    .line 1
    const/4 v0, -0x1

    .line 2
    iput v0, p0, Lx63;->c:I

    .line 3
    .line 4
    iget-object v0, p0, Lx63;->d:[F

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([FF)V

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lx63;->e:[F

    .line 13
    .line 14
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([FF)V

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lx63;->f:[F

    .line 18
    .line 19
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([FF)V

    .line 20
    .line 21
    .line 22
    iget-object v0, p0, Lx63;->g:[F

    .line 23
    .line 24
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([FF)V

    .line 25
    .line 26
    .line 27
    iget-object v0, p0, Lx63;->h:[I

    .line 28
    .line 29
    const/4 v1, 0x0

    .line 30
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([II)V

    .line 31
    .line 32
    .line 33
    iget-object v0, p0, Lx63;->i:[I

    .line 34
    .line 35
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([II)V

    .line 36
    .line 37
    .line 38
    iget-object v0, p0, Lx63;->j:[I

    .line 39
    .line 40
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([II)V

    .line 41
    .line 42
    .line 43
    iput v1, p0, Lx63;->k:I

    .line 44
    .line 45
    :cond_0
    iget-object v0, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 46
    .line 47
    if-eqz v0, :cond_1

    .line 48
    .line 49
    invoke-virtual {v0}, Landroid/view/VelocityTracker;->recycle()V

    .line 50
    .line 51
    .line 52
    const/4 v0, 0x0

    .line 53
    iput-object v0, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 54
    .line 55
    :cond_1
    return-void
.end method

.method public final b(Landroid/view/View;I)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lx63;->u:Lei0;

    .line 6
    .line 7
    if-ne v0, v1, :cond_2

    .line 8
    .line 9
    iput-object p1, p0, Lx63;->s:Landroid/view/View;

    .line 10
    .line 11
    iput p2, p0, Lx63;->c:I

    .line 12
    .line 13
    invoke-virtual {p1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    check-cast p1, Lbi0;

    .line 18
    .line 19
    const/4 p2, 0x0

    .line 20
    iput-boolean p2, p1, Lbi0;->c:Z

    .line 21
    .line 22
    iget-object p1, p0, Lx63;->r:Ldi0;

    .line 23
    .line 24
    iget-object p2, p1, Ldi0;->d:Lei0;

    .line 25
    .line 26
    iget-byte p1, p1, Ldi0;->a:B

    .line 27
    .line 28
    const/4 v0, 0x3

    .line 29
    if-ne p1, v0, :cond_0

    .line 30
    .line 31
    const/4 v0, 0x5

    .line 32
    :cond_0
    invoke-virtual {p2, v0}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    if-eqz p1, :cond_1

    .line 37
    .line 38
    invoke-virtual {p2, p1}, Lei0;->closeDrawer(Landroid/view/View;)V

    .line 39
    .line 40
    .line 41
    :cond_1
    const/4 p1, 0x1

    .line 42
    invoke-virtual {p0, p1}, Lx63;->q(I)V

    .line 43
    .line 44
    .line 45
    return-void

    .line 46
    :cond_2
    const-string p0, "captureChildView: parameter must be a descendant of the ViewDragHelper\'s tracked parent view ("

    .line 47
    .line 48
    const-string p1, ")"

    .line 49
    .line 50
    invoke-static {v1, p1, p0}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-void
.end method

.method public final c(FIFI)Z
    .locals 2

    .line 1
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-static {p3}, Ljava/lang/Math;->abs(F)F

    .line 6
    .line 7
    .line 8
    move-result p3

    .line 9
    iget-object v0, p0, Lx63;->h:[I

    .line 10
    .line 11
    aget v0, v0, p2

    .line 12
    .line 13
    and-int/2addr v0, p4

    .line 14
    if-ne v0, p4, :cond_1

    .line 15
    .line 16
    iget-byte v0, p0, Lx63;->p:B

    .line 17
    .line 18
    and-int/2addr v0, p4

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    iget-object v0, p0, Lx63;->j:[I

    .line 22
    .line 23
    aget v0, v0, p2

    .line 24
    .line 25
    and-int/2addr v0, p4

    .line 26
    if-eq v0, p4, :cond_1

    .line 27
    .line 28
    iget-object v0, p0, Lx63;->i:[I

    .line 29
    .line 30
    aget p2, v0, p2

    .line 31
    .line 32
    and-int v0, p2, p4

    .line 33
    .line 34
    if-eq v0, p4, :cond_1

    .line 35
    .line 36
    iget p0, p0, Lx63;->b:I

    .line 37
    .line 38
    int-to-float v0, p0

    .line 39
    cmpg-float v1, p1, v0

    .line 40
    .line 41
    if-gtz v1, :cond_0

    .line 42
    .line 43
    cmpg-float p3, p3, v0

    .line 44
    .line 45
    if-lez p3, :cond_1

    .line 46
    .line 47
    :cond_0
    and-int/2addr p2, p4

    .line 48
    if-nez p2, :cond_1

    .line 49
    .line 50
    int-to-float p0, p0

    .line 51
    cmpl-float p0, p1, p0

    .line 52
    .line 53
    if-lez p0, :cond_1

    .line 54
    .line 55
    const/4 p0, 0x1

    .line 56
    return p0

    .line 57
    :cond_1
    const/4 p0, 0x0

    .line 58
    return p0
.end method

.method public final d(Landroid/view/View;F)Z
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_1

    .line 3
    .line 4
    iget-object v1, p0, Lx63;->r:Ldi0;

    .line 5
    .line 6
    iget-object v1, v1, Ldi0;->d:Lei0;

    .line 7
    .line 8
    invoke-virtual {v1, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move p1, v0

    .line 20
    :goto_0
    if-lez p1, :cond_1

    .line 21
    .line 22
    invoke-static {p2}, Ljava/lang/Math;->abs(F)F

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    iget p0, p0, Lx63;->b:I

    .line 27
    .line 28
    int-to-float p0, p0

    .line 29
    cmpl-float p0, p1, p0

    .line 30
    .line 31
    if-lez p0, :cond_1

    .line 32
    .line 33
    const/4 p0, 0x1

    .line 34
    return p0

    .line 35
    :cond_1
    return v0
.end method

.method public final e(I)V
    .locals 4

    .line 1
    iget-object v0, p0, Lx63;->d:[F

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget v1, p0, Lx63;->k:I

    .line 6
    .line 7
    const/4 v2, 0x1

    .line 8
    shl-int/2addr v2, p1

    .line 9
    and-int v3, v1, v2

    .line 10
    .line 11
    if-eqz v3, :cond_0

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    aput v3, v0, p1

    .line 15
    .line 16
    iget-object v0, p0, Lx63;->e:[F

    .line 17
    .line 18
    aput v3, v0, p1

    .line 19
    .line 20
    iget-object v0, p0, Lx63;->f:[F

    .line 21
    .line 22
    aput v3, v0, p1

    .line 23
    .line 24
    iget-object v0, p0, Lx63;->g:[F

    .line 25
    .line 26
    aput v3, v0, p1

    .line 27
    .line 28
    iget-object v0, p0, Lx63;->h:[I

    .line 29
    .line 30
    const/4 v3, 0x0

    .line 31
    aput v3, v0, p1

    .line 32
    .line 33
    iget-object v0, p0, Lx63;->i:[I

    .line 34
    .line 35
    aput v3, v0, p1

    .line 36
    .line 37
    iget-object v0, p0, Lx63;->j:[I

    .line 38
    .line 39
    aput v3, v0, p1

    .line 40
    .line 41
    not-int p1, v2

    .line 42
    and-int/2addr v1, p1

    .line 43
    iput v1, p0, Lx63;->k:I

    .line 44
    .line 45
    :cond_0
    return-void
.end method

.method public final f(III)I
    .locals 3

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return p0

    .line 5
    :cond_0
    iget-object p0, p0, Lx63;->u:Lei0;

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    div-int/lit8 v0, p0, 0x2

    .line 12
    .line 13
    invoke-static {p1}, Ljava/lang/Math;->abs(I)I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    int-to-float v1, v1

    .line 18
    int-to-float p0, p0

    .line 19
    div-float/2addr v1, p0

    .line 20
    const/high16 p0, 0x3f800000    # 1.0f

    .line 21
    .line 22
    invoke-static {p0, v1}, Ljava/lang/Math;->min(FF)F

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    int-to-float v0, v0

    .line 27
    const/high16 v2, 0x3f000000    # 0.5f

    .line 28
    .line 29
    sub-float/2addr v1, v2

    .line 30
    const v2, 0x3ef1463b

    .line 31
    .line 32
    .line 33
    mul-float/2addr v1, v2

    .line 34
    float-to-double v1, v1

    .line 35
    invoke-static {v1, v2}, Ljava/lang/Math;->sin(D)D

    .line 36
    .line 37
    .line 38
    move-result-wide v1

    .line 39
    double-to-float v1, v1

    .line 40
    mul-float/2addr v1, v0

    .line 41
    add-float/2addr v1, v0

    .line 42
    invoke-static {p2}, Ljava/lang/Math;->abs(I)I

    .line 43
    .line 44
    .line 45
    move-result p2

    .line 46
    if-lez p2, :cond_1

    .line 47
    .line 48
    int-to-float p0, p2

    .line 49
    div-float/2addr v1, p0

    .line 50
    invoke-static {v1}, Ljava/lang/Math;->abs(F)F

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    const/high16 p1, 0x447a0000    # 1000.0f

    .line 55
    .line 56
    mul-float/2addr p0, p1

    .line 57
    invoke-static {p0}, Ljava/lang/Math;->round(F)I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    shl-int/lit8 p0, p0, 0x2

    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    invoke-static {p1}, Ljava/lang/Math;->abs(I)I

    .line 65
    .line 66
    .line 67
    move-result p1

    .line 68
    int-to-float p1, p1

    .line 69
    int-to-float p2, p3

    .line 70
    div-float/2addr p1, p2

    .line 71
    add-float/2addr p1, p0

    .line 72
    const/high16 p0, 0x43800000    # 256.0f

    .line 73
    .line 74
    mul-float/2addr p1, p0

    .line 75
    float-to-int p0, p1

    .line 76
    :goto_0
    const/16 p1, 0x258

    .line 77
    .line 78
    invoke-static {p0, p1}, Ljava/lang/Math;->min(II)I

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    return p0
.end method

.method public final g()Z
    .locals 10

    .line 1
    iget-byte v0, p0, Lx63;->a:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    if-ne v0, v2, :cond_5

    .line 6
    .line 7
    iget-object v0, p0, Lx63;->q:Landroid/widget/OverScroller;

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/widget/OverScroller;->computeScrollOffset()Z

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    invoke-virtual {v0}, Landroid/widget/OverScroller;->getCurrX()I

    .line 14
    .line 15
    .line 16
    move-result v4

    .line 17
    invoke-virtual {v0}, Landroid/widget/OverScroller;->getCurrY()I

    .line 18
    .line 19
    .line 20
    move-result v5

    .line 21
    iget-object v6, p0, Lx63;->s:Landroid/view/View;

    .line 22
    .line 23
    invoke-virtual {v6}, Landroid/view/View;->getLeft()I

    .line 24
    .line 25
    .line 26
    move-result v6

    .line 27
    sub-int v6, v4, v6

    .line 28
    .line 29
    iget-object v7, p0, Lx63;->s:Landroid/view/View;

    .line 30
    .line 31
    invoke-virtual {v7}, Landroid/view/View;->getTop()I

    .line 32
    .line 33
    .line 34
    move-result v7

    .line 35
    sub-int v7, v5, v7

    .line 36
    .line 37
    if-eqz v6, :cond_0

    .line 38
    .line 39
    iget-object v8, p0, Lx63;->s:Landroid/view/View;

    .line 40
    .line 41
    sget-object v9, Lu63;->a:Ljava/util/WeakHashMap;

    .line 42
    .line 43
    invoke-virtual {v8, v6}, Landroid/view/View;->offsetLeftAndRight(I)V

    .line 44
    .line 45
    .line 46
    :cond_0
    if-eqz v7, :cond_1

    .line 47
    .line 48
    iget-object v8, p0, Lx63;->s:Landroid/view/View;

    .line 49
    .line 50
    sget-object v9, Lu63;->a:Ljava/util/WeakHashMap;

    .line 51
    .line 52
    invoke-virtual {v8, v7}, Landroid/view/View;->offsetTopAndBottom(I)V

    .line 53
    .line 54
    .line 55
    :cond_1
    if-nez v6, :cond_2

    .line 56
    .line 57
    if-eqz v7, :cond_3

    .line 58
    .line 59
    :cond_2
    iget-object v6, p0, Lx63;->r:Ldi0;

    .line 60
    .line 61
    iget-object v7, p0, Lx63;->s:Landroid/view/View;

    .line 62
    .line 63
    invoke-virtual {v6, v7, v4}, Ldi0;->b(Landroid/view/View;I)V

    .line 64
    .line 65
    .line 66
    :cond_3
    if-eqz v3, :cond_4

    .line 67
    .line 68
    invoke-virtual {v0}, Landroid/widget/OverScroller;->getFinalX()I

    .line 69
    .line 70
    .line 71
    move-result v6

    .line 72
    if-ne v4, v6, :cond_4

    .line 73
    .line 74
    invoke-virtual {v0}, Landroid/widget/OverScroller;->getFinalY()I

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-ne v5, v4, :cond_4

    .line 79
    .line 80
    invoke-virtual {v0}, Landroid/widget/OverScroller;->abortAnimation()V

    .line 81
    .line 82
    .line 83
    move v3, v1

    .line 84
    :cond_4
    if-nez v3, :cond_5

    .line 85
    .line 86
    iget-object v0, p0, Lx63;->u:Lei0;

    .line 87
    .line 88
    iget-object v3, p0, Lx63;->v:Ln4;

    .line 89
    .line 90
    invoke-virtual {v0, v3}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 91
    .line 92
    .line 93
    :cond_5
    iget-byte p0, p0, Lx63;->a:B

    .line 94
    .line 95
    if-ne p0, v2, :cond_6

    .line 96
    .line 97
    const/4 p0, 0x1

    .line 98
    return p0

    .line 99
    :cond_6
    return v1
.end method

.method public final h(F)V
    .locals 11

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lx63;->t:Z

    .line 3
    .line 4
    iget-object v1, p0, Lx63;->s:Landroid/view/View;

    .line 5
    .line 6
    iget-object v2, p0, Lx63;->r:Ldi0;

    .line 7
    .line 8
    iget-object v3, v2, Ldi0;->d:Lei0;

    .line 9
    .line 10
    invoke-virtual {v3, v1}, Lei0;->getDrawerViewOffset(Landroid/view/View;)F

    .line 11
    .line 12
    .line 13
    move-result v4

    .line 14
    invoke-virtual {v1}, Landroid/view/View;->getWidth()I

    .line 15
    .line 16
    .line 17
    move-result v5

    .line 18
    const/4 v6, 0x3

    .line 19
    invoke-virtual {v3, v1, v6}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 20
    .line 21
    .line 22
    move-result v6

    .line 23
    const/4 v7, 0x0

    .line 24
    const/high16 v8, 0x3f000000    # 0.5f

    .line 25
    .line 26
    const/4 v9, 0x0

    .line 27
    if-eqz v6, :cond_2

    .line 28
    .line 29
    cmpl-float p1, p1, v9

    .line 30
    .line 31
    if-gtz p1, :cond_1

    .line 32
    .line 33
    if-nez p1, :cond_0

    .line 34
    .line 35
    cmpl-float p1, v4, v8

    .line 36
    .line 37
    if-gtz p1, :cond_1

    .line 38
    .line 39
    :cond_0
    neg-int p1, v5

    .line 40
    goto :goto_1

    .line 41
    :cond_1
    move p1, v7

    .line 42
    goto :goto_1

    .line 43
    :cond_2
    invoke-virtual {v3}, Landroid/view/View;->getWidth()I

    .line 44
    .line 45
    .line 46
    move-result v6

    .line 47
    cmpg-float v10, p1, v9

    .line 48
    .line 49
    if-ltz v10, :cond_4

    .line 50
    .line 51
    cmpl-float p1, p1, v9

    .line 52
    .line 53
    if-nez p1, :cond_3

    .line 54
    .line 55
    cmpl-float p1, v4, v8

    .line 56
    .line 57
    if-gtz p1, :cond_4

    .line 58
    .line 59
    :cond_3
    :goto_0
    move p1, v6

    .line 60
    goto :goto_1

    .line 61
    :cond_4
    sub-int/2addr v6, v5

    .line 62
    goto :goto_0

    .line 63
    :goto_1
    iget-object v2, v2, Ldi0;->b:Lx63;

    .line 64
    .line 65
    invoke-virtual {v1}, Landroid/view/View;->getTop()I

    .line 66
    .line 67
    .line 68
    move-result v1

    .line 69
    iget-boolean v4, v2, Lx63;->t:Z

    .line 70
    .line 71
    if-eqz v4, :cond_6

    .line 72
    .line 73
    iget-object v4, v2, Lx63;->l:Landroid/view/VelocityTracker;

    .line 74
    .line 75
    iget v5, v2, Lx63;->c:I

    .line 76
    .line 77
    invoke-virtual {v4, v5}, Landroid/view/VelocityTracker;->getXVelocity(I)F

    .line 78
    .line 79
    .line 80
    move-result v4

    .line 81
    float-to-int v4, v4

    .line 82
    iget-object v5, v2, Lx63;->l:Landroid/view/VelocityTracker;

    .line 83
    .line 84
    iget v6, v2, Lx63;->c:I

    .line 85
    .line 86
    invoke-virtual {v5, v6}, Landroid/view/VelocityTracker;->getYVelocity(I)F

    .line 87
    .line 88
    .line 89
    move-result v5

    .line 90
    float-to-int v5, v5

    .line 91
    invoke-virtual {v2, p1, v1, v4, v5}, Lx63;->j(IIII)Z

    .line 92
    .line 93
    .line 94
    invoke-virtual {v3}, Landroid/view/View;->invalidate()V

    .line 95
    .line 96
    .line 97
    iput-boolean v7, p0, Lx63;->t:Z

    .line 98
    .line 99
    iget-byte p1, p0, Lx63;->a:B

    .line 100
    .line 101
    if-ne p1, v0, :cond_5

    .line 102
    .line 103
    invoke-virtual {p0, v7}, Lx63;->q(I)V

    .line 104
    .line 105
    .line 106
    :cond_5
    return-void

    .line 107
    :cond_6
    const-string p0, "Cannot settleCapturedViewAt outside of a call to Callback#onViewReleased"

    .line 108
    .line 109
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    return-void
.end method

.method public final i(II)Landroid/view/View;
    .locals 3

    .line 1
    iget-object p0, p0, Lx63;->u:Lei0;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    add-int/lit8 v0, v0, -0x1

    .line 8
    .line 9
    :goto_0
    if-ltz v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {v1}, Landroid/view/View;->getLeft()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    if-lt p1, v2, :cond_0

    .line 20
    .line 21
    invoke-virtual {v1}, Landroid/view/View;->getRight()I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-ge p1, v2, :cond_0

    .line 26
    .line 27
    invoke-virtual {v1}, Landroid/view/View;->getTop()I

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-lt p2, v2, :cond_0

    .line 32
    .line 33
    invoke-virtual {v1}, Landroid/view/View;->getBottom()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    if-ge p2, v2, :cond_0

    .line 38
    .line 39
    return-object v1

    .line 40
    :cond_0
    add-int/lit8 v0, v0, -0x1

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    const/4 p0, 0x0

    .line 44
    return-object p0
.end method

.method public final j(IIII)Z
    .locals 11

    .line 1
    iget-object v0, p0, Lx63;->s:Landroid/view/View;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/View;->getLeft()I

    .line 4
    .line 5
    .line 6
    move-result v2

    .line 7
    iget-object v0, p0, Lx63;->s:Landroid/view/View;

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/view/View;->getTop()I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    sub-int v4, p1, v2

    .line 14
    .line 15
    sub-int v5, p2, v3

    .line 16
    .line 17
    iget-object v1, p0, Lx63;->q:Landroid/widget/OverScroller;

    .line 18
    .line 19
    const/4 p1, 0x0

    .line 20
    if-nez v4, :cond_0

    .line 21
    .line 22
    if-nez v5, :cond_0

    .line 23
    .line 24
    invoke-virtual {v1}, Landroid/widget/OverScroller;->abortAnimation()V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0, p1}, Lx63;->q(I)V

    .line 28
    .line 29
    .line 30
    return p1

    .line 31
    :cond_0
    iget-object p2, p0, Lx63;->s:Landroid/view/View;

    .line 32
    .line 33
    iget v0, p0, Lx63;->n:F

    .line 34
    .line 35
    float-to-int v0, v0

    .line 36
    iget v6, p0, Lx63;->m:F

    .line 37
    .line 38
    float-to-int v6, v6

    .line 39
    invoke-static {p3}, Ljava/lang/Math;->abs(I)I

    .line 40
    .line 41
    .line 42
    move-result v7

    .line 43
    if-ge v7, v0, :cond_1

    .line 44
    .line 45
    move p3, p1

    .line 46
    goto :goto_0

    .line 47
    :cond_1
    if-le v7, v6, :cond_3

    .line 48
    .line 49
    if-lez p3, :cond_2

    .line 50
    .line 51
    move p3, v6

    .line 52
    goto :goto_0

    .line 53
    :cond_2
    neg-int p3, v6

    .line 54
    :cond_3
    :goto_0
    iget v0, p0, Lx63;->n:F

    .line 55
    .line 56
    float-to-int v0, v0

    .line 57
    invoke-static {p4}, Ljava/lang/Math;->abs(I)I

    .line 58
    .line 59
    .line 60
    move-result v7

    .line 61
    if-ge v7, v0, :cond_4

    .line 62
    .line 63
    move p4, p1

    .line 64
    goto :goto_1

    .line 65
    :cond_4
    if-le v7, v6, :cond_6

    .line 66
    .line 67
    if-lez p4, :cond_5

    .line 68
    .line 69
    move p4, v6

    .line 70
    goto :goto_1

    .line 71
    :cond_5
    neg-int p4, v6

    .line 72
    :cond_6
    :goto_1
    invoke-static {v4}, Ljava/lang/Math;->abs(I)I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    invoke-static {v5}, Ljava/lang/Math;->abs(I)I

    .line 77
    .line 78
    .line 79
    move-result v6

    .line 80
    invoke-static {p3}, Ljava/lang/Math;->abs(I)I

    .line 81
    .line 82
    .line 83
    move-result v7

    .line 84
    invoke-static {p4}, Ljava/lang/Math;->abs(I)I

    .line 85
    .line 86
    .line 87
    move-result v8

    .line 88
    add-int v9, v7, v8

    .line 89
    .line 90
    add-int v10, v0, v6

    .line 91
    .line 92
    if-eqz p3, :cond_7

    .line 93
    .line 94
    int-to-float v0, v7

    .line 95
    int-to-float v7, v9

    .line 96
    :goto_2
    div-float/2addr v0, v7

    .line 97
    goto :goto_3

    .line 98
    :cond_7
    int-to-float v0, v0

    .line 99
    int-to-float v7, v10

    .line 100
    goto :goto_2

    .line 101
    :goto_3
    if-eqz p4, :cond_8

    .line 102
    .line 103
    int-to-float v6, v8

    .line 104
    int-to-float v7, v9

    .line 105
    :goto_4
    div-float/2addr v6, v7

    .line 106
    goto :goto_5

    .line 107
    :cond_8
    int-to-float v6, v6

    .line 108
    int-to-float v7, v10

    .line 109
    goto :goto_4

    .line 110
    :goto_5
    iget-object v7, p0, Lx63;->r:Ldi0;

    .line 111
    .line 112
    iget-object v7, v7, Ldi0;->d:Lei0;

    .line 113
    .line 114
    invoke-virtual {v7, p2}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 115
    .line 116
    .line 117
    move-result v7

    .line 118
    if-eqz v7, :cond_9

    .line 119
    .line 120
    invoke-virtual {p2}, Landroid/view/View;->getWidth()I

    .line 121
    .line 122
    .line 123
    move-result p2

    .line 124
    goto :goto_6

    .line 125
    :cond_9
    move p2, p1

    .line 126
    :goto_6
    invoke-virtual {p0, v4, p3, p2}, Lx63;->f(III)I

    .line 127
    .line 128
    .line 129
    move-result p2

    .line 130
    invoke-virtual {p0, v5, p4, p1}, Lx63;->f(III)I

    .line 131
    .line 132
    .line 133
    move-result p1

    .line 134
    int-to-float p2, p2

    .line 135
    mul-float/2addr p2, v0

    .line 136
    int-to-float p1, p1

    .line 137
    mul-float/2addr p1, v6

    .line 138
    add-float/2addr p1, p2

    .line 139
    float-to-int v6, p1

    .line 140
    invoke-virtual/range {v1 .. v6}, Landroid/widget/OverScroller;->startScroll(IIIII)V

    .line 141
    .line 142
    .line 143
    const/4 p1, 0x2

    .line 144
    invoke-virtual {p0, p1}, Lx63;->q(I)V

    .line 145
    .line 146
    .line 147
    const/4 p0, 0x1

    .line 148
    return p0
.end method

.method public final k(I)Z
    .locals 2

    .line 1
    iget p0, p0, Lx63;->k:I

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    shl-int v1, v0, p1

    .line 5
    .line 6
    and-int/2addr p0, v1

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    return v0

    .line 10
    :cond_0
    new-instance p0, Ljava/lang/StringBuilder;

    .line 11
    .line 12
    const-string v0, "Ignoring pointerId="

    .line 13
    .line 14
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string p1, " because ACTION_DOWN was not received for this pointer before ACTION_MOVE. It likely happened because  ViewDragHelper did not receive all the events in the event stream."

    .line 21
    .line 22
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    const-string p1, "ViewDragHelper"

    .line 30
    .line 31
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    return p0
.end method

.method public final l(Landroid/view/MotionEvent;)V
    .locals 10

    .line 1
    iget-object v0, p0, Lx63;->r:Ldi0;

    .line 2
    .line 3
    iget-object v1, v0, Ldi0;->c:Ln4;

    .line 4
    .line 5
    iget-object v2, v0, Ldi0;->d:Lei0;

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 12
    .line 13
    .line 14
    move-result v4

    .line 15
    if-nez v3, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Lx63;->a()V

    .line 18
    .line 19
    .line 20
    :cond_0
    iget-object v5, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 21
    .line 22
    if-nez v5, :cond_1

    .line 23
    .line 24
    invoke-static {}, Landroid/view/VelocityTracker;->obtain()Landroid/view/VelocityTracker;

    .line 25
    .line 26
    .line 27
    move-result-object v5

    .line 28
    iput-object v5, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 29
    .line 30
    :cond_1
    invoke-virtual {v5, p1}, Landroid/view/VelocityTracker;->addMovement(Landroid/view/MotionEvent;)V

    .line 31
    .line 32
    .line 33
    const-wide/16 v5, 0xa0

    .line 34
    .line 35
    const/4 v7, 0x0

    .line 36
    if-eqz v3, :cond_13

    .line 37
    .line 38
    const/4 v8, 0x1

    .line 39
    if-eq v3, v8, :cond_11

    .line 40
    .line 41
    const/4 v9, 0x2

    .line 42
    if-eq v3, v9, :cond_9

    .line 43
    .line 44
    const/4 v0, 0x3

    .line 45
    if-eq v3, v0, :cond_7

    .line 46
    .line 47
    const/4 v0, 0x5

    .line 48
    if-eq v3, v0, :cond_5

    .line 49
    .line 50
    const/4 v0, 0x6

    .line 51
    if-ne v3, v0, :cond_14

    .line 52
    .line 53
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    iget-byte v1, p0, Lx63;->a:B

    .line 58
    .line 59
    if-ne v1, v8, :cond_4

    .line 60
    .line 61
    iget v1, p0, Lx63;->c:I

    .line 62
    .line 63
    if-ne v0, v1, :cond_4

    .line 64
    .line 65
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 66
    .line 67
    .line 68
    move-result v1

    .line 69
    :goto_0
    const/4 v2, -0x1

    .line 70
    if-ge v7, v1, :cond_3

    .line 71
    .line 72
    invoke-virtual {p1, v7}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    iget v4, p0, Lx63;->c:I

    .line 77
    .line 78
    if-eq v3, v4, :cond_2

    .line 79
    .line 80
    invoke-virtual {p1, v7}, Landroid/view/MotionEvent;->getX(I)F

    .line 81
    .line 82
    .line 83
    move-result v4

    .line 84
    invoke-virtual {p1, v7}, Landroid/view/MotionEvent;->getY(I)F

    .line 85
    .line 86
    .line 87
    move-result v5

    .line 88
    float-to-int v4, v4

    .line 89
    float-to-int v5, v5

    .line 90
    invoke-virtual {p0, v4, v5}, Lx63;->i(II)Landroid/view/View;

    .line 91
    .line 92
    .line 93
    move-result-object v4

    .line 94
    iget-object v5, p0, Lx63;->s:Landroid/view/View;

    .line 95
    .line 96
    if-ne v4, v5, :cond_2

    .line 97
    .line 98
    invoke-virtual {p0, v5, v3}, Lx63;->t(Landroid/view/View;I)Z

    .line 99
    .line 100
    .line 101
    move-result v3

    .line 102
    if-eqz v3, :cond_2

    .line 103
    .line 104
    iget p1, p0, Lx63;->c:I

    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_2
    add-int/lit8 v7, v7, 0x1

    .line 108
    .line 109
    goto :goto_0

    .line 110
    :cond_3
    move p1, v2

    .line 111
    :goto_1
    if-ne p1, v2, :cond_4

    .line 112
    .line 113
    invoke-virtual {p0}, Lx63;->m()V

    .line 114
    .line 115
    .line 116
    :cond_4
    invoke-virtual {p0, v0}, Lx63;->e(I)V

    .line 117
    .line 118
    .line 119
    return-void

    .line 120
    :cond_5
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 121
    .line 122
    .line 123
    move-result v0

    .line 124
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getX(I)F

    .line 125
    .line 126
    .line 127
    move-result v3

    .line 128
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getY(I)F

    .line 129
    .line 130
    .line 131
    move-result p1

    .line 132
    invoke-virtual {p0, v0, v3, p1}, Lx63;->o(IFF)V

    .line 133
    .line 134
    .line 135
    iget-byte v4, p0, Lx63;->a:B

    .line 136
    .line 137
    if-nez v4, :cond_6

    .line 138
    .line 139
    float-to-int v3, v3

    .line 140
    float-to-int p1, p1

    .line 141
    invoke-virtual {p0, v3, p1}, Lx63;->i(II)Landroid/view/View;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    invoke-virtual {p0, p1, v0}, Lx63;->t(Landroid/view/View;I)Z

    .line 146
    .line 147
    .line 148
    iget-object p1, p0, Lx63;->h:[I

    .line 149
    .line 150
    aget p1, p1, v0

    .line 151
    .line 152
    iget-byte p0, p0, Lx63;->p:B

    .line 153
    .line 154
    and-int/2addr p1, p0

    .line 155
    if-eqz p1, :cond_14

    .line 156
    .line 157
    invoke-virtual {v2, v1, v5, v6}, Landroid/view/View;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 158
    .line 159
    .line 160
    return-void

    .line 161
    :cond_6
    float-to-int v1, v3

    .line 162
    float-to-int p1, p1

    .line 163
    iget-object v2, p0, Lx63;->s:Landroid/view/View;

    .line 164
    .line 165
    if-eqz v2, :cond_14

    .line 166
    .line 167
    invoke-virtual {v2}, Landroid/view/View;->getLeft()I

    .line 168
    .line 169
    .line 170
    move-result v3

    .line 171
    if-lt v1, v3, :cond_14

    .line 172
    .line 173
    invoke-virtual {v2}, Landroid/view/View;->getRight()I

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    if-ge v1, v3, :cond_14

    .line 178
    .line 179
    invoke-virtual {v2}, Landroid/view/View;->getTop()I

    .line 180
    .line 181
    .line 182
    move-result v1

    .line 183
    if-lt p1, v1, :cond_14

    .line 184
    .line 185
    invoke-virtual {v2}, Landroid/view/View;->getBottom()I

    .line 186
    .line 187
    .line 188
    move-result v1

    .line 189
    if-ge p1, v1, :cond_14

    .line 190
    .line 191
    iget-object p1, p0, Lx63;->s:Landroid/view/View;

    .line 192
    .line 193
    invoke-virtual {p0, p1, v0}, Lx63;->t(Landroid/view/View;I)Z

    .line 194
    .line 195
    .line 196
    return-void

    .line 197
    :cond_7
    iget-byte p1, p0, Lx63;->a:B

    .line 198
    .line 199
    if-ne p1, v8, :cond_8

    .line 200
    .line 201
    const/4 p1, 0x0

    .line 202
    invoke-virtual {p0, p1}, Lx63;->h(F)V

    .line 203
    .line 204
    .line 205
    :cond_8
    invoke-virtual {p0}, Lx63;->a()V

    .line 206
    .line 207
    .line 208
    return-void

    .line 209
    :cond_9
    iget-byte v1, p0, Lx63;->a:B

    .line 210
    .line 211
    if-ne v1, v8, :cond_e

    .line 212
    .line 213
    iget v1, p0, Lx63;->c:I

    .line 214
    .line 215
    invoke-virtual {p0, v1}, Lx63;->k(I)Z

    .line 216
    .line 217
    .line 218
    move-result v1

    .line 219
    if-eqz v1, :cond_14

    .line 220
    .line 221
    iget v1, p0, Lx63;->c:I

    .line 222
    .line 223
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->findPointerIndex(I)I

    .line 224
    .line 225
    .line 226
    move-result v1

    .line 227
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getX(I)F

    .line 228
    .line 229
    .line 230
    move-result v2

    .line 231
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getY(I)F

    .line 232
    .line 233
    .line 234
    move-result v1

    .line 235
    iget-object v3, p0, Lx63;->f:[F

    .line 236
    .line 237
    iget v4, p0, Lx63;->c:I

    .line 238
    .line 239
    aget v3, v3, v4

    .line 240
    .line 241
    sub-float/2addr v2, v3

    .line 242
    float-to-int v2, v2

    .line 243
    iget-object v3, p0, Lx63;->g:[F

    .line 244
    .line 245
    aget v3, v3, v4

    .line 246
    .line 247
    sub-float/2addr v1, v3

    .line 248
    float-to-int v1, v1

    .line 249
    iget-object v3, p0, Lx63;->s:Landroid/view/View;

    .line 250
    .line 251
    invoke-virtual {v3}, Landroid/view/View;->getLeft()I

    .line 252
    .line 253
    .line 254
    move-result v3

    .line 255
    add-int/2addr v3, v2

    .line 256
    iget-object v4, p0, Lx63;->s:Landroid/view/View;

    .line 257
    .line 258
    invoke-virtual {v4}, Landroid/view/View;->getTop()I

    .line 259
    .line 260
    .line 261
    iget-object v4, p0, Lx63;->s:Landroid/view/View;

    .line 262
    .line 263
    invoke-virtual {v4}, Landroid/view/View;->getLeft()I

    .line 264
    .line 265
    .line 266
    move-result v4

    .line 267
    iget-object v5, p0, Lx63;->s:Landroid/view/View;

    .line 268
    .line 269
    invoke-virtual {v5}, Landroid/view/View;->getTop()I

    .line 270
    .line 271
    .line 272
    move-result v5

    .line 273
    if-eqz v2, :cond_a

    .line 274
    .line 275
    iget-object v6, p0, Lx63;->s:Landroid/view/View;

    .line 276
    .line 277
    invoke-virtual {v0, v6, v3}, Ldi0;->a(Landroid/view/View;I)I

    .line 278
    .line 279
    .line 280
    move-result v3

    .line 281
    iget-object v6, p0, Lx63;->s:Landroid/view/View;

    .line 282
    .line 283
    sub-int v4, v3, v4

    .line 284
    .line 285
    sget-object v7, Lu63;->a:Ljava/util/WeakHashMap;

    .line 286
    .line 287
    invoke-virtual {v6, v4}, Landroid/view/View;->offsetLeftAndRight(I)V

    .line 288
    .line 289
    .line 290
    :cond_a
    if-eqz v1, :cond_b

    .line 291
    .line 292
    iget-object v4, p0, Lx63;->s:Landroid/view/View;

    .line 293
    .line 294
    invoke-virtual {v4}, Landroid/view/View;->getTop()I

    .line 295
    .line 296
    .line 297
    move-result v4

    .line 298
    iget-object v6, p0, Lx63;->s:Landroid/view/View;

    .line 299
    .line 300
    sub-int/2addr v4, v5

    .line 301
    sget-object v5, Lu63;->a:Ljava/util/WeakHashMap;

    .line 302
    .line 303
    invoke-virtual {v6, v4}, Landroid/view/View;->offsetTopAndBottom(I)V

    .line 304
    .line 305
    .line 306
    :cond_b
    if-nez v2, :cond_c

    .line 307
    .line 308
    if-eqz v1, :cond_d

    .line 309
    .line 310
    :cond_c
    iget-object v1, p0, Lx63;->s:Landroid/view/View;

    .line 311
    .line 312
    invoke-virtual {v0, v1, v3}, Ldi0;->b(Landroid/view/View;I)V

    .line 313
    .line 314
    .line 315
    :cond_d
    invoke-virtual {p0, p1}, Lx63;->p(Landroid/view/MotionEvent;)V

    .line 316
    .line 317
    .line 318
    return-void

    .line 319
    :cond_e
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 320
    .line 321
    .line 322
    move-result v0

    .line 323
    :goto_2
    if-ge v7, v0, :cond_10

    .line 324
    .line 325
    invoke-virtual {p1, v7}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 326
    .line 327
    .line 328
    move-result v1

    .line 329
    invoke-virtual {p0, v1}, Lx63;->k(I)Z

    .line 330
    .line 331
    .line 332
    move-result v2

    .line 333
    if-eqz v2, :cond_f

    .line 334
    .line 335
    invoke-virtual {p1, v7}, Landroid/view/MotionEvent;->getX(I)F

    .line 336
    .line 337
    .line 338
    move-result v2

    .line 339
    invoke-virtual {p1, v7}, Landroid/view/MotionEvent;->getY(I)F

    .line 340
    .line 341
    .line 342
    move-result v3

    .line 343
    iget-object v4, p0, Lx63;->d:[F

    .line 344
    .line 345
    aget v4, v4, v1

    .line 346
    .line 347
    sub-float v4, v2, v4

    .line 348
    .line 349
    iget-object v5, p0, Lx63;->e:[F

    .line 350
    .line 351
    aget v5, v5, v1

    .line 352
    .line 353
    sub-float v5, v3, v5

    .line 354
    .line 355
    invoke-virtual {p0, v1, v4, v5}, Lx63;->n(IFF)V

    .line 356
    .line 357
    .line 358
    iget-byte v5, p0, Lx63;->a:B

    .line 359
    .line 360
    if-eq v5, v8, :cond_10

    .line 361
    .line 362
    float-to-int v2, v2

    .line 363
    float-to-int v3, v3

    .line 364
    invoke-virtual {p0, v2, v3}, Lx63;->i(II)Landroid/view/View;

    .line 365
    .line 366
    .line 367
    move-result-object v2

    .line 368
    invoke-virtual {p0, v2, v4}, Lx63;->d(Landroid/view/View;F)Z

    .line 369
    .line 370
    .line 371
    move-result v3

    .line 372
    if-eqz v3, :cond_f

    .line 373
    .line 374
    invoke-virtual {p0, v2, v1}, Lx63;->t(Landroid/view/View;I)Z

    .line 375
    .line 376
    .line 377
    move-result v1

    .line 378
    if-nez v1, :cond_10

    .line 379
    .line 380
    :cond_f
    add-int/lit8 v7, v7, 0x1

    .line 381
    .line 382
    goto :goto_2

    .line 383
    :cond_10
    invoke-virtual {p0, p1}, Lx63;->p(Landroid/view/MotionEvent;)V

    .line 384
    .line 385
    .line 386
    return-void

    .line 387
    :cond_11
    iget-byte p1, p0, Lx63;->a:B

    .line 388
    .line 389
    if-ne p1, v8, :cond_12

    .line 390
    .line 391
    invoke-virtual {p0}, Lx63;->m()V

    .line 392
    .line 393
    .line 394
    :cond_12
    invoke-virtual {p0}, Lx63;->a()V

    .line 395
    .line 396
    .line 397
    return-void

    .line 398
    :cond_13
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 399
    .line 400
    .line 401
    move-result v0

    .line 402
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 403
    .line 404
    .line 405
    move-result v3

    .line 406
    invoke-virtual {p1, v7}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 407
    .line 408
    .line 409
    move-result p1

    .line 410
    float-to-int v4, v0

    .line 411
    float-to-int v7, v3

    .line 412
    invoke-virtual {p0, v4, v7}, Lx63;->i(II)Landroid/view/View;

    .line 413
    .line 414
    .line 415
    move-result-object v4

    .line 416
    invoke-virtual {p0, p1, v0, v3}, Lx63;->o(IFF)V

    .line 417
    .line 418
    .line 419
    invoke-virtual {p0, v4, p1}, Lx63;->t(Landroid/view/View;I)Z

    .line 420
    .line 421
    .line 422
    iget-object v0, p0, Lx63;->h:[I

    .line 423
    .line 424
    aget p1, v0, p1

    .line 425
    .line 426
    iget-byte p0, p0, Lx63;->p:B

    .line 427
    .line 428
    and-int/2addr p1, p0

    .line 429
    if-eqz p1, :cond_14

    .line 430
    .line 431
    invoke-virtual {v2, v1, v5, v6}, Landroid/view/View;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 432
    .line 433
    .line 434
    :cond_14
    return-void
.end method

.method public final m()V
    .locals 5

    .line 1
    iget-object v0, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 2
    .line 3
    const/16 v1, 0x3e8

    .line 4
    .line 5
    iget v2, p0, Lx63;->m:F

    .line 6
    .line 7
    invoke-virtual {v0, v1, v2}, Landroid/view/VelocityTracker;->computeCurrentVelocity(IF)V

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 11
    .line 12
    iget v1, p0, Lx63;->c:I

    .line 13
    .line 14
    invoke-virtual {v0, v1}, Landroid/view/VelocityTracker;->getXVelocity(I)F

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    iget v1, p0, Lx63;->n:F

    .line 19
    .line 20
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 21
    .line 22
    .line 23
    move-result v3

    .line 24
    cmpg-float v1, v3, v1

    .line 25
    .line 26
    const/4 v4, 0x0

    .line 27
    if-gez v1, :cond_0

    .line 28
    .line 29
    move v2, v4

    .line 30
    goto :goto_0

    .line 31
    :cond_0
    cmpl-float v1, v3, v2

    .line 32
    .line 33
    if-lez v1, :cond_1

    .line 34
    .line 35
    cmpl-float v0, v0, v4

    .line 36
    .line 37
    if-gtz v0, :cond_2

    .line 38
    .line 39
    neg-float v2, v2

    .line 40
    goto :goto_0

    .line 41
    :cond_1
    move v2, v0

    .line 42
    :cond_2
    :goto_0
    iget-object v0, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 43
    .line 44
    iget v1, p0, Lx63;->c:I

    .line 45
    .line 46
    invoke-virtual {v0, v1}, Landroid/view/VelocityTracker;->getYVelocity(I)F

    .line 47
    .line 48
    .line 49
    invoke-virtual {p0, v2}, Lx63;->h(F)V

    .line 50
    .line 51
    .line 52
    return-void
.end method

.method public final n(IFF)V
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, p2, p1, p3, v0}, Lx63;->c(FIFI)Z

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    const/4 v2, 0x4

    .line 7
    invoke-virtual {p0, p3, p1, p2, v2}, Lx63;->c(FIFI)Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    or-int/lit8 v1, v1, 0x4

    .line 14
    .line 15
    :cond_0
    const/4 v2, 0x2

    .line 16
    invoke-virtual {p0, p2, p1, p3, v2}, Lx63;->c(FIFI)Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_1

    .line 21
    .line 22
    or-int/lit8 v1, v1, 0x2

    .line 23
    .line 24
    :cond_1
    const/16 v2, 0x8

    .line 25
    .line 26
    invoke-virtual {p0, p3, p1, p2, v2}, Lx63;->c(FIFI)Z

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    if-eqz p2, :cond_2

    .line 31
    .line 32
    or-int/lit8 v1, v1, 0x8

    .line 33
    .line 34
    :cond_2
    if-eqz v1, :cond_4

    .line 35
    .line 36
    iget-object p2, p0, Lx63;->i:[I

    .line 37
    .line 38
    aget p3, p2, p1

    .line 39
    .line 40
    or-int/2addr p3, v1

    .line 41
    aput p3, p2, p1

    .line 42
    .line 43
    and-int/2addr v1, v0

    .line 44
    iget-object p0, p0, Lx63;->r:Ldi0;

    .line 45
    .line 46
    iget-object p2, p0, Ldi0;->d:Lei0;

    .line 47
    .line 48
    if-ne v1, v0, :cond_3

    .line 49
    .line 50
    const/4 p3, 0x3

    .line 51
    invoke-virtual {p2, p3}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 52
    .line 53
    .line 54
    move-result-object p3

    .line 55
    goto :goto_0

    .line 56
    :cond_3
    const/4 p3, 0x5

    .line 57
    invoke-virtual {p2, p3}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 58
    .line 59
    .line 60
    move-result-object p3

    .line 61
    :goto_0
    if-eqz p3, :cond_4

    .line 62
    .line 63
    invoke-virtual {p2, p3}, Lei0;->getDrawerLockMode(Landroid/view/View;)I

    .line 64
    .line 65
    .line 66
    move-result p2

    .line 67
    if-nez p2, :cond_4

    .line 68
    .line 69
    iget-object p0, p0, Ldi0;->b:Lx63;

    .line 70
    .line 71
    invoke-virtual {p0, p3, p1}, Lx63;->b(Landroid/view/View;I)V

    .line 72
    .line 73
    .line 74
    :cond_4
    return-void
.end method

.method public final o(IFF)V
    .locals 10

    .line 1
    iget-object v0, p0, Lx63;->d:[F

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    array-length v2, v0

    .line 7
    if-gt v2, p1, :cond_2

    .line 8
    .line 9
    :cond_0
    add-int/lit8 v2, p1, 0x1

    .line 10
    .line 11
    new-array v3, v2, [F

    .line 12
    .line 13
    new-array v4, v2, [F

    .line 14
    .line 15
    new-array v5, v2, [F

    .line 16
    .line 17
    new-array v6, v2, [F

    .line 18
    .line 19
    new-array v7, v2, [I

    .line 20
    .line 21
    new-array v8, v2, [I

    .line 22
    .line 23
    new-array v2, v2, [I

    .line 24
    .line 25
    if-eqz v0, :cond_1

    .line 26
    .line 27
    array-length v9, v0

    .line 28
    invoke-static {v0, v1, v3, v1, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 29
    .line 30
    .line 31
    iget-object v0, p0, Lx63;->e:[F

    .line 32
    .line 33
    array-length v9, v0

    .line 34
    invoke-static {v0, v1, v4, v1, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 35
    .line 36
    .line 37
    iget-object v0, p0, Lx63;->f:[F

    .line 38
    .line 39
    array-length v9, v0

    .line 40
    invoke-static {v0, v1, v5, v1, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 41
    .line 42
    .line 43
    iget-object v0, p0, Lx63;->g:[F

    .line 44
    .line 45
    array-length v9, v0

    .line 46
    invoke-static {v0, v1, v6, v1, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 47
    .line 48
    .line 49
    iget-object v0, p0, Lx63;->h:[I

    .line 50
    .line 51
    array-length v9, v0

    .line 52
    invoke-static {v0, v1, v7, v1, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 53
    .line 54
    .line 55
    iget-object v0, p0, Lx63;->i:[I

    .line 56
    .line 57
    array-length v9, v0

    .line 58
    invoke-static {v0, v1, v8, v1, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 59
    .line 60
    .line 61
    iget-object v0, p0, Lx63;->j:[I

    .line 62
    .line 63
    array-length v9, v0

    .line 64
    invoke-static {v0, v1, v2, v1, v9}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 65
    .line 66
    .line 67
    :cond_1
    iput-object v3, p0, Lx63;->d:[F

    .line 68
    .line 69
    iput-object v4, p0, Lx63;->e:[F

    .line 70
    .line 71
    iput-object v5, p0, Lx63;->f:[F

    .line 72
    .line 73
    iput-object v6, p0, Lx63;->g:[F

    .line 74
    .line 75
    iput-object v7, p0, Lx63;->h:[I

    .line 76
    .line 77
    iput-object v8, p0, Lx63;->i:[I

    .line 78
    .line 79
    iput-object v2, p0, Lx63;->j:[I

    .line 80
    .line 81
    move-object v0, v3

    .line 82
    :cond_2
    iget-object v2, p0, Lx63;->f:[F

    .line 83
    .line 84
    aput p2, v2, p1

    .line 85
    .line 86
    aput p2, v0, p1

    .line 87
    .line 88
    iget-object v0, p0, Lx63;->e:[F

    .line 89
    .line 90
    iget-object v2, p0, Lx63;->g:[F

    .line 91
    .line 92
    aput p3, v2, p1

    .line 93
    .line 94
    aput p3, v0, p1

    .line 95
    .line 96
    iget-object v0, p0, Lx63;->h:[I

    .line 97
    .line 98
    float-to-int p2, p2

    .line 99
    float-to-int p3, p3

    .line 100
    iget-object v2, p0, Lx63;->u:Lei0;

    .line 101
    .line 102
    invoke-virtual {v2}, Landroid/view/View;->getLeft()I

    .line 103
    .line 104
    .line 105
    move-result v3

    .line 106
    iget v4, p0, Lx63;->o:I

    .line 107
    .line 108
    add-int/2addr v3, v4

    .line 109
    const/4 v5, 0x1

    .line 110
    if-ge p2, v3, :cond_3

    .line 111
    .line 112
    move v1, v5

    .line 113
    :cond_3
    invoke-virtual {v2}, Landroid/view/View;->getTop()I

    .line 114
    .line 115
    .line 116
    move-result v3

    .line 117
    add-int/2addr v3, v4

    .line 118
    if-ge p3, v3, :cond_4

    .line 119
    .line 120
    or-int/lit8 v1, v1, 0x4

    .line 121
    .line 122
    :cond_4
    invoke-virtual {v2}, Landroid/view/View;->getRight()I

    .line 123
    .line 124
    .line 125
    move-result v3

    .line 126
    sub-int/2addr v3, v4

    .line 127
    if-le p2, v3, :cond_5

    .line 128
    .line 129
    or-int/lit8 v1, v1, 0x2

    .line 130
    .line 131
    :cond_5
    invoke-virtual {v2}, Landroid/view/View;->getBottom()I

    .line 132
    .line 133
    .line 134
    move-result p2

    .line 135
    sub-int/2addr p2, v4

    .line 136
    if-le p3, p2, :cond_6

    .line 137
    .line 138
    or-int/lit8 v1, v1, 0x8

    .line 139
    .line 140
    :cond_6
    aput v1, v0, p1

    .line 141
    .line 142
    iget p2, p0, Lx63;->k:I

    .line 143
    .line 144
    shl-int/2addr v5, p1

    .line 145
    or-int/2addr p2, v5

    .line 146
    iput p2, p0, Lx63;->k:I

    .line 147
    .line 148
    return-void
.end method

.method public final p(Landroid/view/MotionEvent;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :goto_0
    if-ge v1, v0, :cond_1

    .line 7
    .line 8
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    invoke-virtual {p0, v2}, Lx63;->k(I)Z

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    if-eqz v3, :cond_0

    .line 17
    .line 18
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getX(I)F

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    invoke-virtual {p1, v1}, Landroid/view/MotionEvent;->getY(I)F

    .line 23
    .line 24
    .line 25
    move-result v4

    .line 26
    iget-object v5, p0, Lx63;->f:[F

    .line 27
    .line 28
    aput v3, v5, v2

    .line 29
    .line 30
    iget-object v3, p0, Lx63;->g:[F

    .line 31
    .line 32
    aput v4, v3, v2

    .line 33
    .line 34
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    return-void
.end method

.method public final q(I)V
    .locals 3

    .line 1
    iget-object v0, p0, Lx63;->u:Lei0;

    .line 2
    .line 3
    iget-object v1, p0, Lx63;->v:Ln4;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/view/View;->removeCallbacks(Ljava/lang/Runnable;)Z

    .line 6
    .line 7
    .line 8
    iget-byte v0, p0, Lx63;->a:B

    .line 9
    .line 10
    if-eq v0, p1, :cond_0

    .line 11
    .line 12
    iput-byte p1, p0, Lx63;->a:B

    .line 13
    .line 14
    iget-object v0, p0, Lx63;->r:Ldi0;

    .line 15
    .line 16
    iget-object v1, v0, Ldi0;->d:Lei0;

    .line 17
    .line 18
    iget-byte v2, v0, Ldi0;->a:B

    .line 19
    .line 20
    iget-object v0, v0, Ldi0;->b:Lx63;

    .line 21
    .line 22
    iget-object v0, v0, Lx63;->s:Landroid/view/View;

    .line 23
    .line 24
    invoke-virtual {v1, v2, p1, v0}, Lei0;->updateDrawerState(IILandroid/view/View;)V

    .line 25
    .line 26
    .line 27
    iget-byte p1, p0, Lx63;->a:B

    .line 28
    .line 29
    if-nez p1, :cond_0

    .line 30
    .line 31
    const/4 p1, 0x0

    .line 32
    iput-object p1, p0, Lx63;->s:Landroid/view/View;

    .line 33
    .line 34
    :cond_0
    return-void
.end method

.method public final r(Landroid/view/MotionEvent;)Z
    .locals 14

    .line 1
    iget-object v0, p0, Lx63;->r:Ldi0;

    .line 2
    .line 3
    iget-object v1, v0, Ldi0;->c:Ln4;

    .line 4
    .line 5
    iget-object v2, v0, Ldi0;->d:Lei0;

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionIndex()I

    .line 12
    .line 13
    .line 14
    move-result v4

    .line 15
    if-nez v3, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Lx63;->a()V

    .line 18
    .line 19
    .line 20
    :cond_0
    iget-object v5, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 21
    .line 22
    if-nez v5, :cond_1

    .line 23
    .line 24
    invoke-static {}, Landroid/view/VelocityTracker;->obtain()Landroid/view/VelocityTracker;

    .line 25
    .line 26
    .line 27
    move-result-object v5

    .line 28
    iput-object v5, p0, Lx63;->l:Landroid/view/VelocityTracker;

    .line 29
    .line 30
    :cond_1
    invoke-virtual {v5, p1}, Landroid/view/VelocityTracker;->addMovement(Landroid/view/MotionEvent;)V

    .line 31
    .line 32
    .line 33
    const-wide/16 v5, 0xa0

    .line 34
    .line 35
    const/4 v7, 0x2

    .line 36
    const/4 v8, 0x0

    .line 37
    const/4 v9, 0x1

    .line 38
    if-eqz v3, :cond_b

    .line 39
    .line 40
    if-eq v3, v9, :cond_a

    .line 41
    .line 42
    if-eq v3, v7, :cond_4

    .line 43
    .line 44
    const/4 v0, 0x3

    .line 45
    if-eq v3, v0, :cond_a

    .line 46
    .line 47
    const/4 v0, 0x5

    .line 48
    if-eq v3, v0, :cond_2

    .line 49
    .line 50
    const/4 v0, 0x6

    .line 51
    if-ne v3, v0, :cond_d

    .line 52
    .line 53
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 54
    .line 55
    .line 56
    move-result p1

    .line 57
    invoke-virtual {p0, p1}, Lx63;->e(I)V

    .line 58
    .line 59
    .line 60
    goto/16 :goto_3

    .line 61
    .line 62
    :cond_2
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getX(I)F

    .line 67
    .line 68
    .line 69
    move-result v3

    .line 70
    invoke-virtual {p1, v4}, Landroid/view/MotionEvent;->getY(I)F

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    invoke-virtual {p0, v0, v3, p1}, Lx63;->o(IFF)V

    .line 75
    .line 76
    .line 77
    iget-byte v4, p0, Lx63;->a:B

    .line 78
    .line 79
    if-nez v4, :cond_3

    .line 80
    .line 81
    iget-object p1, p0, Lx63;->h:[I

    .line 82
    .line 83
    aget p1, p1, v0

    .line 84
    .line 85
    iget-byte v0, p0, Lx63;->p:B

    .line 86
    .line 87
    and-int/2addr p1, v0

    .line 88
    if-eqz p1, :cond_d

    .line 89
    .line 90
    invoke-virtual {v2, v1, v5, v6}, Landroid/view/View;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 91
    .line 92
    .line 93
    goto/16 :goto_3

    .line 94
    .line 95
    :cond_3
    if-ne v4, v7, :cond_d

    .line 96
    .line 97
    float-to-int v1, v3

    .line 98
    float-to-int p1, p1

    .line 99
    invoke-virtual {p0, v1, p1}, Lx63;->i(II)Landroid/view/View;

    .line 100
    .line 101
    .line 102
    move-result-object p1

    .line 103
    iget-object v1, p0, Lx63;->s:Landroid/view/View;

    .line 104
    .line 105
    if-ne p1, v1, :cond_d

    .line 106
    .line 107
    invoke-virtual {p0, p1, v0}, Lx63;->t(Landroid/view/View;I)Z

    .line 108
    .line 109
    .line 110
    goto/16 :goto_3

    .line 111
    .line 112
    :cond_4
    iget-object v1, p0, Lx63;->d:[F

    .line 113
    .line 114
    if-eqz v1, :cond_d

    .line 115
    .line 116
    iget-object v1, p0, Lx63;->e:[F

    .line 117
    .line 118
    if-eqz v1, :cond_d

    .line 119
    .line 120
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getPointerCount()I

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    move v3, v8

    .line 125
    :goto_0
    if-ge v3, v1, :cond_9

    .line 126
    .line 127
    invoke-virtual {p1, v3}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 128
    .line 129
    .line 130
    move-result v4

    .line 131
    invoke-virtual {p0, v4}, Lx63;->k(I)Z

    .line 132
    .line 133
    .line 134
    move-result v5

    .line 135
    if-eqz v5, :cond_8

    .line 136
    .line 137
    invoke-virtual {p1, v3}, Landroid/view/MotionEvent;->getX(I)F

    .line 138
    .line 139
    .line 140
    move-result v5

    .line 141
    invoke-virtual {p1, v3}, Landroid/view/MotionEvent;->getY(I)F

    .line 142
    .line 143
    .line 144
    move-result v6

    .line 145
    iget-object v7, p0, Lx63;->d:[F

    .line 146
    .line 147
    aget v7, v7, v4

    .line 148
    .line 149
    sub-float v7, v5, v7

    .line 150
    .line 151
    iget-object v10, p0, Lx63;->e:[F

    .line 152
    .line 153
    aget v10, v10, v4

    .line 154
    .line 155
    sub-float v10, v6, v10

    .line 156
    .line 157
    float-to-int v5, v5

    .line 158
    float-to-int v6, v6

    .line 159
    invoke-virtual {p0, v5, v6}, Lx63;->i(II)Landroid/view/View;

    .line 160
    .line 161
    .line 162
    move-result-object v5

    .line 163
    if-eqz v5, :cond_5

    .line 164
    .line 165
    invoke-virtual {p0, v5, v7}, Lx63;->d(Landroid/view/View;F)Z

    .line 166
    .line 167
    .line 168
    move-result v6

    .line 169
    if-eqz v6, :cond_5

    .line 170
    .line 171
    move v6, v9

    .line 172
    goto :goto_1

    .line 173
    :cond_5
    move v6, v8

    .line 174
    :goto_1
    if-eqz v6, :cond_7

    .line 175
    .line 176
    invoke-virtual {v5}, Landroid/view/View;->getLeft()I

    .line 177
    .line 178
    .line 179
    move-result v11

    .line 180
    float-to-int v12, v7

    .line 181
    add-int/2addr v12, v11

    .line 182
    invoke-virtual {v0, v5, v12}, Ldi0;->a(Landroid/view/View;I)I

    .line 183
    .line 184
    .line 185
    move-result v12

    .line 186
    invoke-virtual {v5}, Landroid/view/View;->getTop()I

    .line 187
    .line 188
    .line 189
    invoke-virtual {v5}, Landroid/view/View;->getTop()I

    .line 190
    .line 191
    .line 192
    invoke-virtual {v2, v5}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 193
    .line 194
    .line 195
    move-result v13

    .line 196
    if-eqz v13, :cond_6

    .line 197
    .line 198
    invoke-virtual {v5}, Landroid/view/View;->getWidth()I

    .line 199
    .line 200
    .line 201
    move-result v13

    .line 202
    goto :goto_2

    .line 203
    :cond_6
    move v13, v8

    .line 204
    :goto_2
    if-eqz v13, :cond_9

    .line 205
    .line 206
    if-lez v13, :cond_7

    .line 207
    .line 208
    if-eq v12, v11, :cond_9

    .line 209
    .line 210
    :cond_7
    invoke-virtual {p0, v4, v7, v10}, Lx63;->n(IFF)V

    .line 211
    .line 212
    .line 213
    iget-byte v7, p0, Lx63;->a:B

    .line 214
    .line 215
    if-eq v7, v9, :cond_9

    .line 216
    .line 217
    if-eqz v6, :cond_8

    .line 218
    .line 219
    invoke-virtual {p0, v5, v4}, Lx63;->t(Landroid/view/View;I)Z

    .line 220
    .line 221
    .line 222
    move-result v4

    .line 223
    if-nez v4, :cond_9

    .line 224
    .line 225
    :cond_8
    add-int/lit8 v3, v3, 0x1

    .line 226
    .line 227
    goto :goto_0

    .line 228
    :cond_9
    invoke-virtual {p0, p1}, Lx63;->p(Landroid/view/MotionEvent;)V

    .line 229
    .line 230
    .line 231
    goto :goto_3

    .line 232
    :cond_a
    invoke-virtual {p0}, Lx63;->a()V

    .line 233
    .line 234
    .line 235
    goto :goto_3

    .line 236
    :cond_b
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 237
    .line 238
    .line 239
    move-result v0

    .line 240
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 241
    .line 242
    .line 243
    move-result v3

    .line 244
    invoke-virtual {p1, v8}, Landroid/view/MotionEvent;->getPointerId(I)I

    .line 245
    .line 246
    .line 247
    move-result p1

    .line 248
    invoke-virtual {p0, p1, v0, v3}, Lx63;->o(IFF)V

    .line 249
    .line 250
    .line 251
    float-to-int v0, v0

    .line 252
    float-to-int v3, v3

    .line 253
    invoke-virtual {p0, v0, v3}, Lx63;->i(II)Landroid/view/View;

    .line 254
    .line 255
    .line 256
    move-result-object v0

    .line 257
    iget-object v3, p0, Lx63;->s:Landroid/view/View;

    .line 258
    .line 259
    if-ne v0, v3, :cond_c

    .line 260
    .line 261
    iget-byte v3, p0, Lx63;->a:B

    .line 262
    .line 263
    if-ne v3, v7, :cond_c

    .line 264
    .line 265
    invoke-virtual {p0, v0, p1}, Lx63;->t(Landroid/view/View;I)Z

    .line 266
    .line 267
    .line 268
    :cond_c
    iget-object v0, p0, Lx63;->h:[I

    .line 269
    .line 270
    aget p1, v0, p1

    .line 271
    .line 272
    iget-byte v0, p0, Lx63;->p:B

    .line 273
    .line 274
    and-int/2addr p1, v0

    .line 275
    if-eqz p1, :cond_d

    .line 276
    .line 277
    invoke-virtual {v2, v1, v5, v6}, Landroid/view/View;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 278
    .line 279
    .line 280
    :cond_d
    :goto_3
    iget-byte p0, p0, Lx63;->a:B

    .line 281
    .line 282
    if-ne p0, v9, :cond_e

    .line 283
    .line 284
    return v9

    .line 285
    :cond_e
    return v8
.end method

.method public final s(Landroid/view/View;II)Z
    .locals 0

    .line 1
    iput-object p1, p0, Lx63;->s:Landroid/view/View;

    .line 2
    .line 3
    const/4 p1, -0x1

    .line 4
    iput p1, p0, Lx63;->c:I

    .line 5
    .line 6
    const/4 p1, 0x0

    .line 7
    invoke-virtual {p0, p2, p3, p1, p1}, Lx63;->j(IIII)Z

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    if-nez p1, :cond_0

    .line 12
    .line 13
    iget-byte p2, p0, Lx63;->a:B

    .line 14
    .line 15
    if-nez p2, :cond_0

    .line 16
    .line 17
    iget-object p2, p0, Lx63;->s:Landroid/view/View;

    .line 18
    .line 19
    if-eqz p2, :cond_0

    .line 20
    .line 21
    const/4 p2, 0x0

    .line 22
    iput-object p2, p0, Lx63;->s:Landroid/view/View;

    .line 23
    .line 24
    :cond_0
    return p1
.end method

.method public final t(Landroid/view/View;I)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lx63;->s:Landroid/view/View;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-ne p1, v0, :cond_0

    .line 5
    .line 6
    iget v0, p0, Lx63;->c:I

    .line 7
    .line 8
    if-ne v0, p2, :cond_0

    .line 9
    .line 10
    return v1

    .line 11
    :cond_0
    if-eqz p1, :cond_1

    .line 12
    .line 13
    iget-object v0, p0, Lx63;->r:Ldi0;

    .line 14
    .line 15
    iget-object v2, v0, Ldi0;->d:Lei0;

    .line 16
    .line 17
    invoke-virtual {v2, p1}, Lei0;->isDrawerView(Landroid/view/View;)Z

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    if-eqz v3, :cond_1

    .line 22
    .line 23
    iget-byte v0, v0, Ldi0;->a:B

    .line 24
    .line 25
    invoke-virtual {v2, p1, v0}, Lei0;->checkDrawerViewAbsoluteGravity(Landroid/view/View;I)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {v2, p1}, Lei0;->getDrawerLockMode(Landroid/view/View;)I

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    if-nez v0, :cond_1

    .line 36
    .line 37
    iput p2, p0, Lx63;->c:I

    .line 38
    .line 39
    invoke-virtual {p0, p1, p2}, Lx63;->b(Landroid/view/View;I)V

    .line 40
    .line 41
    .line 42
    return v1

    .line 43
    :cond_1
    const/4 p0, 0x0

    .line 44
    return p0
.end method

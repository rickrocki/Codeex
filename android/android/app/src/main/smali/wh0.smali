.class public abstract Lwh0;
.super Landroid/widget/ImageView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static sGlobalLegacyVisibilityHandlingEnabled:Z = false


# instance fields
.field private mAspectRatio:F

.field private mDraweeHolder:Lvh0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lvh0;"
        }
    .end annotation
.end field

.field private mExtraData:Ljava/lang/Object;

.field private mInitialised:Z

.field private mLegacyVisibilityHandlingEnabled:Z

.field private final mMeasureSpec:Ljb;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 1

    .line 1
    invoke-direct {p0, p1}, Landroid/widget/ImageView;-><init>(Landroid/content/Context;)V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljb;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lwh0;->mMeasureSpec:Ljb;

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    iput v0, p0, Lwh0;->mAspectRatio:F

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    iput-boolean v0, p0, Lwh0;->mInitialised:Z

    .line 16
    .line 17
    iput-boolean v0, p0, Lwh0;->mLegacyVisibilityHandlingEnabled:Z

    .line 18
    .line 19
    const/4 v0, 0x0

    .line 20
    iput-object v0, p0, Lwh0;->mExtraData:Ljava/lang/Object;

    .line 21
    .line 22
    invoke-virtual {p0, p1}, Lwh0;->a(Landroid/content/Context;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public static setGlobalLegacyVisibilityHandlingEnabled(Z)V
    .locals 0

    .line 1
    sput-boolean p0, Lwh0;->sGlobalLegacyVisibilityHandlingEnabled:Z

    .line 2
    .line 3
    return-void
.end method


# virtual methods
.method public final a(Landroid/content/Context;)V
    .locals 2

    .line 1
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 5
    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    new-instance v0, Lvh0;

    .line 9
    .line 10
    invoke-direct {v0}, Lvh0;-><init>()V

    .line 11
    .line 12
    .line 13
    :cond_0
    iput-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 14
    .line 15
    iget-boolean v0, p0, Lwh0;->mInitialised:Z

    .line 16
    .line 17
    if-nez v0, :cond_3

    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    iput-boolean v0, p0, Lwh0;->mInitialised:Z

    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/widget/ImageView;->getImageTintList()Landroid/content/res/ColorStateList;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    if-eqz v1, :cond_3

    .line 27
    .line 28
    invoke-virtual {v1}, Landroid/content/res/ColorStateList;->getDefaultColor()I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    invoke-virtual {p0, v1}, Landroid/widget/ImageView;->setColorFilter(I)V

    .line 33
    .line 34
    .line 35
    sget-boolean v1, Lwh0;->sGlobalLegacyVisibilityHandlingEnabled:Z

    .line 36
    .line 37
    if-eqz v1, :cond_1

    .line 38
    .line 39
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationInfo()Landroid/content/pm/ApplicationInfo;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    iget p1, p1, Landroid/content/pm/ApplicationInfo;->targetSdkVersion:I

    .line 44
    .line 45
    const/16 v1, 0x18

    .line 46
    .line 47
    if-ge p1, v1, :cond_2

    .line 48
    .line 49
    :cond_1
    const/4 v0, 0x0

    .line 50
    :cond_2
    iput-boolean v0, p0, Lwh0;->mLegacyVisibilityHandlingEnabled:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    .line 52
    :cond_3
    invoke-static {}, Lqy0;->c()V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :catchall_0
    move-exception p0

    .line 57
    invoke-static {}, Lqy0;->c()V

    .line 58
    .line 59
    .line 60
    throw p0
.end method

.method public final b()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lwh0;->mLegacyVisibilityHandlingEnabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/widget/ImageView;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getVisibility()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    const/4 v1, 0x0

    .line 16
    if-nez p0, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x1

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move p0, v1

    .line 21
    :goto_0
    invoke-virtual {v0, p0, v1}, Landroid/graphics/drawable/Drawable;->setVisible(ZZ)Z

    .line 22
    .line 23
    .line 24
    :cond_1
    return-void
.end method

.method public doAttach()V
    .locals 2

    .line 1
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object v0, p0, Lvh0;->f:Lth0;

    .line 4
    .line 5
    sget-object v1, Lsh0;->k0:Lsh0;

    .line 6
    .line 7
    invoke-virtual {v0, v1}, Lth0;->a(Lsh0;)V

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    iput-boolean v0, p0, Lvh0;->b:Z

    .line 12
    .line 13
    invoke-virtual {p0}, Lvh0;->b()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public doDetach()V
    .locals 2

    .line 1
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object v0, p0, Lvh0;->f:Lth0;

    .line 4
    .line 5
    sget-object v1, Lsh0;->l0:Lsh0;

    .line 6
    .line 7
    invoke-virtual {v0, v1}, Lth0;->a(Lsh0;)V

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    iput-boolean v0, p0, Lvh0;->b:Z

    .line 12
    .line 13
    invoke-virtual {p0}, Lvh0;->b()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public getAspectRatio()F
    .locals 0

    .line 1
    iget p0, p0, Lwh0;->mAspectRatio:F

    .line 2
    .line 3
    return p0
.end method

.method public getController()Lrh0;
    .locals 0

    .line 1
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object p0, p0, Lvh0;->e:Lrh0;

    .line 4
    .line 5
    return-object p0
.end method

.method public getExtraData()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lwh0;->mExtraData:Ljava/lang/Object;

    .line 2
    .line 3
    return-object p0
.end method

.method public getHierarchy()Luh0;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Luh0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object p0, p0, Lvh0;->d:Luh0;

    .line 4
    .line 5
    const-string v0, "Hierarchy has not been set"

    .line 6
    .line 7
    invoke-static {p0, v0}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public getTopLevelDrawable()Landroid/graphics/drawable/Drawable;
    .locals 0

    .line 1
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object p0, p0, Lvh0;->d:Luh0;

    .line 4
    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return-object p0

    .line 9
    :cond_0
    check-cast p0, Lm01;

    .line 10
    .line 11
    iget-object p0, p0, Lm01;->d:Lbg2;

    .line 12
    .line 13
    return-object p0
.end method

.method public hasController()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object p0, p0, Lvh0;->e:Lrh0;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public hasHierarchy()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object p0, p0, Lvh0;->d:Luh0;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public onAttach()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lwh0;->doAttach()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onAttachedToWindow()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/widget/ImageView;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lwh0;->b()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lwh0;->onAttach()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onDetach()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lwh0;->doDetach()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/widget/ImageView;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lwh0;->b()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lwh0;->onDetach()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onFinishTemporaryDetach()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/view/View;->onFinishTemporaryDetach()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lwh0;->b()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lwh0;->onAttach()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onMeasure(II)V
    .locals 6

    .line 1
    iget-object v0, p0, Lwh0;->mMeasureSpec:Ljb;

    .line 2
    .line 3
    iput p1, v0, Ljb;->a:I

    .line 4
    .line 5
    iput p2, v0, Ljb;->b:I

    .line 6
    .line 7
    iget p1, p0, Lwh0;->mAspectRatio:F

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    add-int/2addr v2, v1

    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    add-int/2addr v3, v1

    .line 31
    const/4 v1, 0x0

    .line 32
    cmpg-float v1, p1, v1

    .line 33
    .line 34
    if-lez v1, :cond_2

    .line 35
    .line 36
    if-eqz p2, :cond_2

    .line 37
    .line 38
    iget v1, p2, Landroid/view/ViewGroup$LayoutParams;->height:I

    .line 39
    .line 40
    const/high16 v4, 0x40000000    # 2.0f

    .line 41
    .line 42
    if-eqz v1, :cond_1

    .line 43
    .line 44
    const/4 v5, -0x2

    .line 45
    if-eq v1, v5, :cond_1

    .line 46
    .line 47
    iget p2, p2, Landroid/view/ViewGroup$LayoutParams;->width:I

    .line 48
    .line 49
    if-eqz p2, :cond_0

    .line 50
    .line 51
    if-ne p2, v5, :cond_2

    .line 52
    .line 53
    :cond_0
    iget p2, v0, Ljb;->b:I

    .line 54
    .line 55
    invoke-static {p2}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 56
    .line 57
    .line 58
    move-result p2

    .line 59
    sub-int/2addr p2, v3

    .line 60
    int-to-float p2, p2

    .line 61
    mul-float/2addr p2, p1

    .line 62
    int-to-float p1, v2

    .line 63
    add-float/2addr p2, p1

    .line 64
    float-to-int p1, p2

    .line 65
    iget p2, v0, Ljb;->a:I

    .line 66
    .line 67
    invoke-static {p1, p2}, Landroid/view/View;->resolveSize(II)I

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    invoke-static {p1, v4}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 72
    .line 73
    .line 74
    move-result p1

    .line 75
    iput p1, v0, Ljb;->a:I

    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_1
    iget p2, v0, Ljb;->a:I

    .line 79
    .line 80
    invoke-static {p2}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 81
    .line 82
    .line 83
    move-result p2

    .line 84
    sub-int/2addr p2, v2

    .line 85
    int-to-float p2, p2

    .line 86
    div-float/2addr p2, p1

    .line 87
    int-to-float p1, v3

    .line 88
    add-float/2addr p2, p1

    .line 89
    float-to-int p1, p2

    .line 90
    iget p2, v0, Ljb;->b:I

    .line 91
    .line 92
    invoke-static {p1, p2}, Landroid/view/View;->resolveSize(II)I

    .line 93
    .line 94
    .line 95
    move-result p1

    .line 96
    invoke-static {p1, v4}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 97
    .line 98
    .line 99
    move-result p1

    .line 100
    iput p1, v0, Ljb;->b:I

    .line 101
    .line 102
    :cond_2
    :goto_0
    iget-object p1, p0, Lwh0;->mMeasureSpec:Ljb;

    .line 103
    .line 104
    iget p2, p1, Ljb;->a:I

    .line 105
    .line 106
    iget p1, p1, Ljb;->b:I

    .line 107
    .line 108
    invoke-super {p0, p2, p1}, Landroid/widget/ImageView;->onMeasure(II)V

    .line 109
    .line 110
    .line 111
    return-void
.end method

.method public onStartTemporaryDetach()V
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/view/View;->onStartTemporaryDetach()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lwh0;->b()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lwh0;->onDetach()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvh0;->d()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-object v0, v0, Lvh0;->e:Lrh0;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    check-cast v0, Lr;

    .line 14
    .line 15
    sget-object v1, Lr;->s:Ljava/lang/Class;

    .line 16
    .line 17
    sget-object v2, Lgq0;->a:Lgw1;

    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    const/4 v2, 0x2

    .line 23
    invoke-static {v2}, Lgw1;->g(I)Z

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    if-eqz v2, :cond_0

    .line 28
    .line 29
    invoke-static {v0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    iget-object v0, v0, Lr;->h:Ljava/lang/String;

    .line 38
    .line 39
    const-string v3, "controller %x %s: onTouchEvent %s"

    .line 40
    .line 41
    invoke-static {v1, v3, v2, v0, p1}, Lgq0;->q(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    :cond_0
    invoke-super {p0, p1}, Landroid/view/View;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    return p0
.end method

.method public onVisibilityChanged(Landroid/view/View;I)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2}, Landroid/view/View;->onVisibilityChanged(Landroid/view/View;I)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lwh0;->b()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public resetActualImage()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Lwh0;->setController(Lrh0;)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public setAspectRatio(F)V
    .locals 1

    .line 1
    iget v0, p0, Lwh0;->mAspectRatio:F

    .line 2
    .line 3
    cmpl-float v0, p1, v0

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iput p1, p0, Lwh0;->mAspectRatio:F

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public setController(Lrh0;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lvh0;->f(Lrh0;)V

    .line 4
    .line 5
    .line 6
    iget-object p1, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 7
    .line 8
    iget-object p1, p1, Lvh0;->d:Luh0;

    .line 9
    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    check-cast p1, Lm01;

    .line 15
    .line 16
    iget-object p1, p1, Lm01;->d:Lbg2;

    .line 17
    .line 18
    :goto_0
    invoke-super {p0, p1}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public setExtraData(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lwh0;->mExtraData:Ljava/lang/Object;

    .line 2
    .line 3
    return-void
.end method

.method public setHierarchy(Luh0;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Luh0;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 2
    .line 3
    iget-object v1, v0, Lvh0;->f:Lth0;

    .line 4
    .line 5
    sget-object v2, Lsh0;->W:Lsh0;

    .line 6
    .line 7
    invoke-virtual {v1, v2}, Lth0;->a(Lsh0;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0}, Lvh0;->d()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    iget-object v2, v0, Lvh0;->d:Luh0;

    .line 15
    .line 16
    const/4 v3, 0x0

    .line 17
    if-nez v2, :cond_0

    .line 18
    .line 19
    move-object v2, v3

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    check-cast v2, Lm01;

    .line 22
    .line 23
    iget-object v2, v2, Lm01;->d:Lbg2;

    .line 24
    .line 25
    :goto_0
    if-eqz v2, :cond_1

    .line 26
    .line 27
    iput-object v3, v2, Lbg2;->X:Lvh0;

    .line 28
    .line 29
    :cond_1
    const-string v2, "Hierarchy cannot be null"

    .line 30
    .line 31
    invoke-static {p1, v2}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    iput-object p1, v0, Lvh0;->d:Luh0;

    .line 35
    .line 36
    move-object v2, p1

    .line 37
    check-cast v2, Lm01;

    .line 38
    .line 39
    iget-object v2, v2, Lm01;->d:Lbg2;

    .line 40
    .line 41
    if-eqz v2, :cond_2

    .line 42
    .line 43
    invoke-virtual {v2}, Landroid/graphics/drawable/Drawable;->isVisible()Z

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    if-nez v2, :cond_2

    .line 48
    .line 49
    const/4 v2, 0x0

    .line 50
    goto :goto_1

    .line 51
    :cond_2
    const/4 v2, 0x1

    .line 52
    :goto_1
    invoke-virtual {v0, v2}, Lvh0;->e(Z)V

    .line 53
    .line 54
    .line 55
    iget-object v2, v0, Lvh0;->d:Luh0;

    .line 56
    .line 57
    if-nez v2, :cond_3

    .line 58
    .line 59
    move-object v2, v3

    .line 60
    goto :goto_2

    .line 61
    :cond_3
    check-cast v2, Lm01;

    .line 62
    .line 63
    iget-object v2, v2, Lm01;->d:Lbg2;

    .line 64
    .line 65
    :goto_2
    if-eqz v2, :cond_4

    .line 66
    .line 67
    iput-object v0, v2, Lbg2;->X:Lvh0;

    .line 68
    .line 69
    :cond_4
    if-eqz v1, :cond_5

    .line 70
    .line 71
    iget-object v0, v0, Lvh0;->e:Lrh0;

    .line 72
    .line 73
    if-eqz v0, :cond_5

    .line 74
    .line 75
    check-cast v0, Lq22;

    .line 76
    .line 77
    invoke-virtual {v0, p1}, Lq22;->r(Luh0;)V

    .line 78
    .line 79
    .line 80
    :cond_5
    iget-object p1, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 81
    .line 82
    iget-object p1, p1, Lvh0;->d:Luh0;

    .line 83
    .line 84
    if-eqz p1, :cond_6

    .line 85
    .line 86
    check-cast p1, Lm01;

    .line 87
    .line 88
    iget-object v3, p1, Lm01;->d:Lbg2;

    .line 89
    .line 90
    :cond_6
    invoke-super {p0, v3}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 91
    .line 92
    .line 93
    return-void
.end method

.method public setImageBitmap(Landroid/graphics/Bitmap;)V
    .locals 2
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, v0}, Lwh0;->a(Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-virtual {v0, v1}, Lvh0;->f(Lrh0;)V

    .line 12
    .line 13
    .line 14
    invoke-super {p0, p1}, Landroid/widget/ImageView;->setImageBitmap(Landroid/graphics/Bitmap;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public setImageDrawable(Landroid/graphics/drawable/Drawable;)V
    .locals 2
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, v0}, Lwh0;->a(Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-virtual {v0, v1}, Lvh0;->f(Lrh0;)V

    .line 12
    .line 13
    .line 14
    invoke-super {p0, p1}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public setImageResource(I)V
    .locals 2
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, v0}, Lwh0;->a(Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-virtual {v0, v1}, Lvh0;->f(Lrh0;)V

    .line 12
    .line 13
    .line 14
    invoke-super {p0, p1}, Landroid/widget/ImageView;->setImageResource(I)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public setImageURI(Landroid/net/Uri;)V
    .locals 2
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0, v0}, Lwh0;->a(Landroid/content/Context;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-virtual {v0, v1}, Lvh0;->f(Lrh0;)V

    .line 12
    .line 13
    .line 14
    invoke-super {p0, p1}, Landroid/widget/ImageView;->setImageURI(Landroid/net/Uri;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public setLegacyVisibilityHandlingEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lwh0;->mLegacyVisibilityHandlingEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public toString()Ljava/lang/String;
    .locals 2

    .line 1
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object p0, p0, Lwh0;->mDraweeHolder:Lvh0;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lvh0;->toString()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const-string p0, "<no holder set>"

    .line 15
    .line 16
    :goto_0
    const-string v1, "holder"

    .line 17
    .line 18
    invoke-virtual {v0, p0, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0}, Lag3;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method

.class public final Llt2;
.super Landroid/view/animation/Animation;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Llt2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Llt2;->X:Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;

    .line 4
    .line 5
    invoke-direct {p0}, Landroid/view/animation/Animation;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final applyTransformation(FLandroid/view/animation/Transformation;)V
    .locals 1

    .line 1
    iget-byte p2, p0, Llt2;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Llt2;->X:Lcom/facebook/react/views/swiperefresh/ReactSwipeRefreshLayout;

    .line 4
    .line 5
    packed-switch p2, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0, p1}, Lqt2;->moveToStart(F)V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :pswitch_0
    iget-boolean p2, p0, Lqt2;->mUsingCustomStart:Z

    .line 13
    .line 14
    iget v0, p0, Lqt2;->mSpinnerOffsetEnd:I

    .line 15
    .line 16
    if-nez p2, :cond_0

    .line 17
    .line 18
    iget p2, p0, Lqt2;->mOriginalOffsetTop:I

    .line 19
    .line 20
    invoke-static {p2}, Ljava/lang/Math;->abs(I)I

    .line 21
    .line 22
    .line 23
    move-result p2

    .line 24
    sub-int/2addr v0, p2

    .line 25
    :cond_0
    iget p2, p0, Lqt2;->mFrom:I

    .line 26
    .line 27
    sub-int/2addr v0, p2

    .line 28
    int-to-float v0, v0

    .line 29
    mul-float/2addr v0, p1

    .line 30
    float-to-int v0, v0

    .line 31
    add-int/2addr p2, v0

    .line 32
    iget-object v0, p0, Lqt2;->mCircleView:La10;

    .line 33
    .line 34
    invoke-virtual {v0}, Landroid/view/View;->getTop()I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    sub-int/2addr p2, v0

    .line 39
    invoke-virtual {p0, p2}, Lqt2;->setTargetOffsetTopAndBottom(I)V

    .line 40
    .line 41
    .line 42
    iget-object p0, p0, Lqt2;->mProgress:Le10;

    .line 43
    .line 44
    const/high16 p2, 0x3f800000    # 1.0f

    .line 45
    .line 46
    sub-float/2addr p2, p1

    .line 47
    iget-object p1, p0, Le10;->W:Ld10;

    .line 48
    .line 49
    iget v0, p1, Ld10;->p:F

    .line 50
    .line 51
    cmpl-float v0, p2, v0

    .line 52
    .line 53
    if-eqz v0, :cond_1

    .line 54
    .line 55
    iput p2, p1, Ld10;->p:F

    .line 56
    .line 57
    :cond_1
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 58
    .line 59
    .line 60
    return-void

    .line 61
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

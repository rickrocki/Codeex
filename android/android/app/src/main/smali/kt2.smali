.class public final Lkt2;
.super Landroid/view/animation/Animation;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic W:I

.field public final synthetic X:S

.field public final synthetic Y:Lqt2;


# direct methods
.method public constructor <init>(Lqt2;II)V
    .locals 0

    .line 1
    iput-object p1, p0, Lkt2;->Y:Lqt2;

    .line 2
    .line 3
    iput p2, p0, Lkt2;->W:I

    .line 4
    .line 5
    iput-short p3, p0, Lkt2;->X:S

    .line 6
    .line 7
    invoke-direct {p0}, Landroid/view/animation/Animation;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final applyTransformation(FLandroid/view/animation/Transformation;)V
    .locals 2

    .line 1
    iget-object p2, p0, Lkt2;->Y:Lqt2;

    .line 2
    .line 3
    iget-object p2, p2, Lqt2;->mProgress:Le10;

    .line 4
    .line 5
    iget v0, p0, Lkt2;->W:I

    .line 6
    .line 7
    int-to-float v1, v0

    .line 8
    iget-short p0, p0, Lkt2;->X:S

    .line 9
    .line 10
    sub-int/2addr p0, v0

    .line 11
    int-to-float p0, p0

    .line 12
    mul-float/2addr p0, p1

    .line 13
    add-float/2addr p0, v1

    .line 14
    float-to-int p0, p0

    .line 15
    invoke-virtual {p2, p0}, Le10;->setAlpha(I)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

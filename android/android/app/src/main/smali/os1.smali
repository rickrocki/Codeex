.class public abstract Los1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Landroid/util/Rational;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-object v0, p0, Los1;->a:Landroid/util/Rational;

    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public a(FF)Landroid/graphics/PointF;
    .locals 1

    .line 1
    new-instance p0, Landroid/graphics/PointF;

    .line 2
    .line 3
    const/high16 v0, 0x3f800000    # 1.0f

    .line 4
    .line 5
    div-float/2addr p1, v0

    .line 6
    div-float/2addr p2, v0

    .line 7
    invoke-direct {p0, p1, p2}, Landroid/graphics/PointF;-><init>(FF)V

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final b(FFF)Lns1;
    .locals 1

    .line 1
    invoke-virtual {p0, p1, p2}, Los1;->a(FF)Landroid/graphics/PointF;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    new-instance p2, Lns1;

    .line 6
    .line 7
    iget v0, p1, Landroid/graphics/PointF;->x:F

    .line 8
    .line 9
    iget p1, p1, Landroid/graphics/PointF;->y:F

    .line 10
    .line 11
    iget-object p0, p0, Los1;->a:Landroid/util/Rational;

    .line 12
    .line 13
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput v0, p2, Lns1;->a:F

    .line 17
    .line 18
    iput p1, p2, Lns1;->b:F

    .line 19
    .line 20
    iput p3, p2, Lns1;->c:F

    .line 21
    .line 22
    iput-object p0, p2, Lns1;->d:Landroid/util/Rational;

    .line 23
    .line 24
    return-object p2
.end method

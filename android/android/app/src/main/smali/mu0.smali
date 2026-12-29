.class public final Lmu0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Comparator;


# instance fields
.field public final W:Landroid/graphics/Rect;

.field public final X:Landroid/graphics/Rect;

.field public final Y:Z

.field public final Z:Lku0;


# direct methods
.method public constructor <init>(ZLku0;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/graphics/Rect;

    .line 5
    .line 6
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lmu0;->W:Landroid/graphics/Rect;

    .line 10
    .line 11
    new-instance v0, Landroid/graphics/Rect;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lmu0;->X:Landroid/graphics/Rect;

    .line 17
    .line 18
    iput-boolean p1, p0, Lmu0;->Y:Z

    .line 19
    .line 20
    iput-object p2, p0, Lmu0;->Z:Lku0;

    .line 21
    .line 22
    return-void
.end method


# virtual methods
.method public final compare(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 2

    .line 1
    iget-object v0, p0, Lmu0;->Z:Lku0;

    .line 2
    .line 3
    check-cast v0, Lew1;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    check-cast p1, Lg1;

    .line 9
    .line 10
    iget-object v1, p0, Lmu0;->W:Landroid/graphics/Rect;

    .line 11
    .line 12
    invoke-virtual {p1, v1}, Lg1;->g(Landroid/graphics/Rect;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    check-cast p2, Lg1;

    .line 19
    .line 20
    iget-object p1, p0, Lmu0;->X:Landroid/graphics/Rect;

    .line 21
    .line 22
    invoke-virtual {p2, p1}, Lg1;->g(Landroid/graphics/Rect;)V

    .line 23
    .line 24
    .line 25
    iget p2, v1, Landroid/graphics/Rect;->top:I

    .line 26
    .line 27
    iget v0, p1, Landroid/graphics/Rect;->top:I

    .line 28
    .line 29
    if-lt p2, v0, :cond_3

    .line 30
    .line 31
    if-gt p2, v0, :cond_4

    .line 32
    .line 33
    iget p2, v1, Landroid/graphics/Rect;->left:I

    .line 34
    .line 35
    iget v0, p1, Landroid/graphics/Rect;->left:I

    .line 36
    .line 37
    iget-boolean p0, p0, Lmu0;->Y:Z

    .line 38
    .line 39
    if-ge p2, v0, :cond_0

    .line 40
    .line 41
    if-eqz p0, :cond_3

    .line 42
    .line 43
    goto :goto_1

    .line 44
    :cond_0
    if-le p2, v0, :cond_1

    .line 45
    .line 46
    if-eqz p0, :cond_4

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_1
    iget p2, v1, Landroid/graphics/Rect;->bottom:I

    .line 50
    .line 51
    iget v0, p1, Landroid/graphics/Rect;->bottom:I

    .line 52
    .line 53
    if-lt p2, v0, :cond_3

    .line 54
    .line 55
    if-gt p2, v0, :cond_4

    .line 56
    .line 57
    iget p2, v1, Landroid/graphics/Rect;->right:I

    .line 58
    .line 59
    iget p1, p1, Landroid/graphics/Rect;->right:I

    .line 60
    .line 61
    if-ge p2, p1, :cond_2

    .line 62
    .line 63
    if-eqz p0, :cond_3

    .line 64
    .line 65
    goto :goto_1

    .line 66
    :cond_2
    if-le p2, p1, :cond_5

    .line 67
    .line 68
    if-eqz p0, :cond_4

    .line 69
    .line 70
    :cond_3
    :goto_0
    const/4 p0, -0x1

    .line 71
    return p0

    .line 72
    :cond_4
    :goto_1
    const/4 p0, 0x1

    .line 73
    return p0

    .line 74
    :cond_5
    const/4 p0, 0x0

    .line 75
    return p0
.end method

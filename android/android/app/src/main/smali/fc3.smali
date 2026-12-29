.class public abstract Lfc3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Landroid/graphics/drawable/ColorDrawable;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Landroid/graphics/drawable/ColorDrawable;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lfc3;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 8
    .line 9
    return-void
.end method

.method public static a(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;
    .locals 2

    .line 1
    instance-of v0, p0, Landroid/graphics/drawable/BitmapDrawable;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p0, Landroid/graphics/drawable/BitmapDrawable;

    .line 6
    .line 7
    new-instance v0, Lkg2;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/graphics/drawable/BitmapDrawable;->getBitmap()Landroid/graphics/Bitmap;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {p0}, Landroid/graphics/drawable/BitmapDrawable;->getPaint()Landroid/graphics/Paint;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-direct {v0, p2, v1, p0}, Lkg2;-><init>(Landroid/content/res/Resources;Landroid/graphics/Bitmap;Landroid/graphics/Paint;)V

    .line 21
    .line 22
    .line 23
    invoke-static {v0, p1}, Lfc3;->b(Ljg2;Lrg2;)V

    .line 24
    .line 25
    .line 26
    return-object v0

    .line 27
    :cond_0
    instance-of p2, p0, Landroid/graphics/drawable/NinePatchDrawable;

    .line 28
    .line 29
    if-eqz p2, :cond_1

    .line 30
    .line 31
    check-cast p0, Landroid/graphics/drawable/NinePatchDrawable;

    .line 32
    .line 33
    new-instance p2, Lqg2;

    .line 34
    .line 35
    invoke-direct {p2, p0}, Lpg2;-><init>(Landroid/graphics/drawable/Drawable;)V

    .line 36
    .line 37
    .line 38
    invoke-static {p2, p1}, Lfc3;->b(Ljg2;Lrg2;)V

    .line 39
    .line 40
    .line 41
    return-object p2

    .line 42
    :cond_1
    instance-of p2, p0, Landroid/graphics/drawable/ColorDrawable;

    .line 43
    .line 44
    if-eqz p2, :cond_2

    .line 45
    .line 46
    check-cast p0, Landroid/graphics/drawable/ColorDrawable;

    .line 47
    .line 48
    new-instance p2, Llg2;

    .line 49
    .line 50
    invoke-virtual {p0}, Landroid/graphics/drawable/ColorDrawable;->getColor()I

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    invoke-direct {p2, p0}, Llg2;-><init>(I)V

    .line 55
    .line 56
    .line 57
    invoke-static {p2, p1}, Lfc3;->b(Ljg2;Lrg2;)V

    .line 58
    .line 59
    .line 60
    return-object p2

    .line 61
    :cond_2
    const-string p1, "Don\'t know how to round that drawable: %s"

    .line 62
    .line 63
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p2

    .line 67
    const-string v0, "WrappingUtils"

    .line 68
    .line 69
    invoke-static {v0, p1, p2}, Lgq0;->y(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    return-object p0
.end method

.method public static b(Ljg2;Lrg2;)V
    .locals 2

    .line 1
    iget-boolean v0, p1, Lrg2;->b:Z

    .line 2
    .line 3
    invoke-interface {p0, v0}, Ljg2;->a(Z)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p1, Lrg2;->c:[F

    .line 7
    .line 8
    invoke-interface {p0, v0}, Ljg2;->g([F)V

    .line 9
    .line 10
    .line 11
    iget v0, p1, Lrg2;->f:I

    .line 12
    .line 13
    iget v1, p1, Lrg2;->e:F

    .line 14
    .line 15
    invoke-interface {p0, v0, v1}, Ljg2;->setBorder(IF)V

    .line 16
    .line 17
    .line 18
    iget v0, p1, Lrg2;->g:F

    .line 19
    .line 20
    invoke-interface {p0, v0}, Ljg2;->e(F)V

    .line 21
    .line 22
    .line 23
    invoke-interface {p0}, Ljg2;->f()V

    .line 24
    .line 25
    .line 26
    iget-boolean p1, p1, Lrg2;->h:Z

    .line 27
    .line 28
    invoke-interface {p0, p1}, Ljg2;->c(Z)V

    .line 29
    .line 30
    .line 31
    invoke-interface {p0}, Ljg2;->d()V

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public static c(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;
    .locals 3

    .line 1
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    if-eqz p0, :cond_2

    .line 5
    .line 6
    if-eqz p1, :cond_2

    .line 7
    .line 8
    iget v0, p1, Lrg2;->a:I

    .line 9
    .line 10
    const/4 v1, 0x2

    .line 11
    if-ne v0, v1, :cond_2

    .line 12
    .line 13
    instance-of v0, p0, Lmv0;

    .line 14
    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    move-object v0, p0

    .line 18
    check-cast v0, Lmv0;

    .line 19
    .line 20
    :goto_0
    invoke-interface {v0}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    if-eq v1, v0, :cond_0

    .line 25
    .line 26
    instance-of v2, v1, Lmh0;

    .line 27
    .line 28
    if-eqz v2, :cond_0

    .line 29
    .line 30
    move-object v0, v1

    .line 31
    check-cast v0, Lmh0;

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    sget-object v1, Lfc3;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 35
    .line 36
    invoke-interface {v0, v1}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    invoke-static {v1, p1, p2}, Lfc3;->a(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    invoke-interface {v0, p1}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 45
    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_1
    invoke-static {p0, p1, p2}, Lfc3;->a(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 49
    .line 50
    .line 51
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 52
    :cond_2
    :goto_1
    invoke-static {}, Lqy0;->c()V

    .line 53
    .line 54
    .line 55
    return-object p0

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

.method public static d(Landroid/graphics/drawable/Drawable;Lrg2;)Landroid/graphics/drawable/Drawable;
    .locals 2

    .line 1
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    iget v0, p1, Lrg2;->a:I

    .line 9
    .line 10
    const/4 v1, 0x1

    .line 11
    if-ne v0, v1, :cond_0

    .line 12
    .line 13
    new-instance v0, Log2;

    .line 14
    .line 15
    invoke-direct {v0, p0}, Log2;-><init>(Landroid/graphics/drawable/Drawable;)V

    .line 16
    .line 17
    .line 18
    invoke-static {v0, p1}, Lfc3;->b(Ljg2;Lrg2;)V

    .line 19
    .line 20
    .line 21
    iget p0, p1, Lrg2;->d:I

    .line 22
    .line 23
    iput p0, v0, Log2;->e0:I

    .line 24
    .line 25
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    .line 27
    .line 28
    invoke-static {}, Lqy0;->c()V

    .line 29
    .line 30
    .line 31
    return-object v0

    .line 32
    :cond_0
    invoke-static {}, Lqy0;->c()V

    .line 33
    .line 34
    .line 35
    return-object p0

    .line 36
    :catchall_0
    move-exception p0

    .line 37
    invoke-static {}, Lqy0;->c()V

    .line 38
    .line 39
    .line 40
    throw p0
.end method

.method public static e(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;
    .locals 1

    .line 1
    invoke-static {}, Lqy0;->c()V

    .line 2
    .line 3
    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    new-instance v0, Lzh2;

    .line 9
    .line 10
    invoke-direct {v0, p0, p1}, Lzh2;-><init>(Landroid/graphics/drawable/Drawable;Lai2;)V

    .line 11
    .line 12
    .line 13
    invoke-static {}, Lqy0;->c()V

    .line 14
    .line 15
    .line 16
    return-object v0

    .line 17
    :cond_0
    invoke-static {}, Lqy0;->c()V

    .line 18
    .line 19
    .line 20
    return-object p0
.end method

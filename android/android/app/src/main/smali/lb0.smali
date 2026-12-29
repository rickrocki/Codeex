.class public final Llb0;
.super Lch;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lu10;


# static fields
.field public static final synthetic e0:I


# instance fields
.field public Z:Lx10;

.field public volatile a0:Landroid/graphics/Bitmap;

.field public final b0:Lce1;

.field public final c0:I

.field public final d0:I


# direct methods
.method public constructor <init>(Landroid/graphics/Bitmap;La24;Lce1;)V
    .locals 1

    .line 28
    invoke-direct {p0}, Lch;-><init>()V

    .line 29
    iput-object p1, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 30
    iget-object p1, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 31
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    sget-object v0, Lx10;->b0:Liw1;

    invoke-static {p1, p2, v0}, Lx10;->w(Ljava/lang/Object;Lke2;Lw10;)Lkb0;

    move-result-object p1

    .line 33
    iput-object p1, p0, Llb0;->Z:Lx10;

    .line 34
    iput-object p3, p0, Llb0;->b0:Lce1;

    const/4 p1, 0x0

    .line 35
    iput p1, p0, Llb0;->c0:I

    .line 36
    iput p1, p0, Llb0;->d0:I

    return-void
.end method

.method public constructor <init>(Lx10;Lce1;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lch;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lx10;->e()Lx10;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Llb0;->Z:Lx10;

    .line 12
    .line 13
    invoke-virtual {p1}, Lx10;->o()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    check-cast p1, Landroid/graphics/Bitmap;

    .line 18
    .line 19
    iput-object p1, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 20
    .line 21
    iput-object p2, p0, Llb0;->b0:Lce1;

    .line 22
    .line 23
    iput p3, p0, Llb0;->c0:I

    .line 24
    .line 25
    iput p4, p0, Llb0;->d0:I

    .line 26
    .line 27
    return-void
.end method


# virtual methods
.method public final L()Lce1;
    .locals 0

    .line 1
    iget-object p0, p0, Llb0;->b0:Lce1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final a()I
    .locals 3

    .line 1
    iget v0, p0, Llb0;->c0:I

    .line 2
    .line 3
    rem-int/lit16 v0, v0, 0xb4

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    iget v0, p0, Llb0;->d0:I

    .line 9
    .line 10
    const/4 v2, 0x5

    .line 11
    if-eq v0, v2, :cond_1

    .line 12
    .line 13
    const/4 v2, 0x7

    .line 14
    if-eq v0, v2, :cond_1

    .line 15
    .line 16
    iget-object p0, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 17
    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    return v1

    .line 21
    :cond_0
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0

    .line 26
    :cond_1
    iget-object p0, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 27
    .line 28
    if-nez p0, :cond_2

    .line 29
    .line 30
    return v1

    .line 31
    :cond_2
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    return p0
.end method

.method public final b()I
    .locals 3

    .line 1
    iget v0, p0, Llb0;->c0:I

    .line 2
    .line 3
    rem-int/lit16 v0, v0, 0xb4

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    iget v0, p0, Llb0;->d0:I

    .line 9
    .line 10
    const/4 v2, 0x5

    .line 11
    if-eq v0, v2, :cond_1

    .line 12
    .line 13
    const/4 v2, 0x7

    .line 14
    if-eq v0, v2, :cond_1

    .line 15
    .line 16
    iget-object p0, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 17
    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    return v1

    .line 21
    :cond_0
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0

    .line 26
    :cond_1
    iget-object p0, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 27
    .line 28
    if-nez p0, :cond_2

    .line 29
    .line 30
    return v1

    .line 31
    :cond_2
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    return p0
.end method

.method public final close()V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Llb0;->Z:Lx10;

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    iput-object v1, p0, Llb0;->Z:Lx10;

    .line 6
    .line 7
    iput-object v1, p0, Llb0;->a0:Landroid/graphics/Bitmap;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    .line 9
    monitor-exit p0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0}, Lx10;->close()V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void

    .line 16
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    throw v0

    .line 18
    :catchall_0
    move-exception v0

    .line 19
    goto :goto_0
.end method

.method public final d0()I
    .locals 0

    .line 1
    iget-object p0, p0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/facebook/imageutils/BitmapUtil;->getSizeInBytes(Landroid/graphics/Bitmap;)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final finalize()V
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Llb0;->Z:Lx10;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 3
    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    :goto_0
    monitor-exit p0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    return-void

    .line 13
    :cond_1
    const-string v0, "DefaultCloseableStaticBitmap"

    .line 14
    .line 15
    const-string v1, "finalize: %s %x still open."

    .line 16
    .line 17
    const-class v2, Llb0;

    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    filled-new-array {v2, v3}, [Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    invoke-static {v0, v1, v2}, Lgq0;->y(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    :try_start_1
    invoke-virtual {p0}, Llb0;->close()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 39
    .line 40
    .line 41
    invoke-super {p0}, Ljava/lang/Object;->finalize()V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :catchall_0
    move-exception v0

    .line 46
    invoke-super {p0}, Ljava/lang/Object;->finalize()V

    .line 47
    .line 48
    .line 49
    throw v0

    .line 50
    :goto_1
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 51
    throw v0

    .line 52
    :catchall_1
    move-exception v0

    .line 53
    goto :goto_1
.end method

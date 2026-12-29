.class public final Lk22;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzs;
.implements Le23;


# instance fields
.field public final W:Lxt;

.field public final X:Lzf1;

.field public final Y:Lbt;

.field public final Z:Lxt2;


# direct methods
.method public constructor <init>(Lxt;Lzf1;Lbt;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lk22;->W:Lxt;

    .line 8
    .line 9
    iput-object p2, p0, Lk22;->X:Lzf1;

    .line 10
    .line 11
    iput-object p3, p0, Lk22;->Y:Lbt;

    .line 12
    .line 13
    new-instance p1, Lia;

    .line 14
    .line 15
    const/16 p2, 0x1d

    .line 16
    .line 17
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 18
    .line 19
    .line 20
    new-instance p2, Lxt2;

    .line 21
    .line 22
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 23
    .line 24
    .line 25
    iput-object p2, p0, Lk22;->Z:Lxt2;

    .line 26
    .line 27
    return-void
.end method


# virtual methods
.method public final B()Ljava/util/Set;
    .locals 0

    .line 1
    sget-object p0, Lyk0;->W:Lyk0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final O()Lqn0;
    .locals 0

    .line 1
    iget-object p0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    invoke-virtual {p0}, Lbt;->O()Lqn0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final W()I
    .locals 3

    .line 1
    iget-object p0, p0, Lk22;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lio;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    check-cast p0, Ljava/lang/Number;

    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    const/4 v0, 0x0

    .line 26
    if-eqz p0, :cond_2

    .line 27
    .line 28
    const/4 v1, 0x1

    .line 29
    if-eq p0, v1, :cond_1

    .line 30
    .line 31
    const/4 v1, 0x2

    .line 32
    if-ne p0, v1, :cond_0

    .line 33
    .line 34
    return v1

    .line 35
    :cond_0
    const-string v1, "The specified lens facing integer "

    .line 36
    .line 37
    const-string v2, " can not be recognized."

    .line 38
    .line 39
    invoke-static {v1, p0, v2}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return v0

    .line 47
    :cond_1
    return v1

    .line 48
    :cond_2
    return v0
.end method

.method public final X()Ljava/util/Set;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string v0, "Physical camera doesn\'t support this function"

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final b0()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    invoke-virtual {p0}, Lbt;->b0()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    const-class v0, Lgo;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lk22;->Z:Lxt2;

    .line 10
    .line 11
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lgo;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    const-class v0, Lxt;

    .line 22
    .line 23
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    iget-object p0, p0, Lk22;->W:Lxt;

    .line 28
    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_1
    const-class v0, Lot;

    .line 33
    .line 34
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    iget-object p0, p0, Lxt;->b:Lot;

    .line 39
    .line 40
    if-eqz v0, :cond_2

    .line 41
    .line 42
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    return-object p0

    .line 46
    :cond_2
    check-cast p0, Lio;

    .line 47
    .line 48
    invoke-virtual {p0, p1}, Lio;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method

.method public final d0(I)I
    .locals 2

    .line 1
    iget-object v0, p0, Lk22;->W:Lxt;

    .line 2
    .line 3
    iget-object v0, v0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_ORIENTATION:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Lio;

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    check-cast v0, Ljava/lang/Number;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    invoke-static {p1}, Lnx3;->b(I)I

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    invoke-virtual {p0}, Lk22;->W()I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    const/4 v1, 0x1

    .line 34
    if-eq v1, p0, :cond_0

    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    :cond_0
    invoke-static {p1, v0, v1}, Lnx3;->a(IIZ)I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    return p0
.end method

.method public final e0()Z
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string v0, "Physical camera doesn\'t support this function"

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final h()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    iget-object p0, p0, Lbt;->Y:Lev;

    .line 4
    .line 5
    iget-object p0, p0, Lev;->d:Lbu1;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final h0()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 4
    .line 5
    invoke-static {p0}, Ly04;->a(Lxt;)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final i()Lys;
    .locals 2

    .line 1
    iget-object v0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    invoke-interface {v0}, Lzs;->i()Lys;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    new-instance v1, Lxs;

    .line 8
    .line 9
    invoke-virtual {v0}, Lys;->a()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    iget-object p0, p0, Lk22;->W:Lxt;

    .line 14
    .line 15
    iget-object p0, p0, Lxt;->a:Lou0;

    .line 16
    .line 17
    iget-object p0, p0, Lou0;->X:Ljava/lang/String;

    .line 18
    .line 19
    invoke-direct {v1, v0, p0}, Lxs;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-static {v1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    new-instance v0, Lys;

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    invoke-direct {v0, p0, v1}, Lys;-><init>(Ljava/util/List;Lre;)V

    .line 30
    .line 31
    .line 32
    return-object v0
.end method

.method public final j()Lyu;
    .locals 1

    .line 1
    iget-object v0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    invoke-interface {v0}, Lzs;->j()Lyu;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Lag3;->L(Lyu;)Lag3;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iget-object p0, p0, Lk22;->W:Lxt;

    .line 12
    .line 13
    iget-object p0, p0, Lxt;->a:Lou0;

    .line 14
    .line 15
    iget-object p0, p0, Lou0;->X:Ljava/lang/String;

    .line 16
    .line 17
    iput-object p0, v0, Lag3;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    invoke-virtual {v0}, Lag3;->G()Lyu;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method

.method public final l()I
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Lk22;->d0(I)I

    .line 3
    .line 4
    .line 5
    move-result p0

    .line 6
    return p0
.end method

.method public final s()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    invoke-virtual {p0}, Lbt;->s()Landroidx/lifecycle/b;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final t()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final v0()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lk22;->Y:Lbt;

    .line 2
    .line 3
    invoke-virtual {p0}, Lbt;->v0()Landroidx/lifecycle/b;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method public final x0()F
    .locals 2

    .line 1
    iget-object v0, p0, Lk22;->W:Lxt;

    .line 2
    .line 3
    iget-object v1, v0, Lxt;->b:Lot;

    .line 4
    .line 5
    iget-object p0, p0, Lk22;->X:Lzf1;

    .line 6
    .line 7
    invoke-virtual {p0, v1}, Lzf1;->a(Lot;)Ljava/lang/Float;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0

    .line 18
    :cond_0
    invoke-static {}, Lzi3;->j()Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    if-eqz p0, :cond_1

    .line 23
    .line 24
    iget-object p0, v0, Lxt;->a:Lou0;

    .line 25
    .line 26
    iget-object p0, p0, Lou0;->X:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {p0}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    const-string v0, "Failed to calculate intrinsic zoom ratio for physical camera: "

    .line 33
    .line 34
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string v0, "CXCP"

    .line 39
    .line 40
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    :cond_1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 44
    .line 45
    return p0
.end method

.method public final y(Leu0;)Z
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string p1, "Physical camera doesn\'t support this function"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

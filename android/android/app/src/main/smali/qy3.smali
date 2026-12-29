.class public abstract Lqy3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Le70;Lf70;)Le70;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Le70;->getKey()Lf70;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return-object p0
.end method

.method public static final b(IILce2;)Z
    .locals 2

    .line 1
    const v0, 0x3faaaaab

    .line 2
    .line 3
    .line 4
    int-to-float p0, p0

    .line 5
    mul-float/2addr p0, v0

    .line 6
    float-to-int p0, p0

    .line 7
    if-nez p2, :cond_0

    .line 8
    .line 9
    int-to-float p0, p0

    .line 10
    const/high16 p2, 0x45000000    # 2048.0f

    .line 11
    .line 12
    cmpl-float p0, p0, p2

    .line 13
    .line 14
    if-ltz p0, :cond_1

    .line 15
    .line 16
    int-to-float p0, p1

    .line 17
    mul-float/2addr p0, v0

    .line 18
    float-to-int p0, p0

    .line 19
    const/16 p1, 0x800

    .line 20
    .line 21
    if-lt p0, p1, :cond_1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    iget v1, p2, Lce2;->a:I

    .line 25
    .line 26
    if-lt p0, v1, :cond_1

    .line 27
    .line 28
    int-to-float p0, p1

    .line 29
    mul-float/2addr p0, v0

    .line 30
    float-to-int p0, p0

    .line 31
    iget p1, p2, Lce2;->b:I

    .line 32
    .line 33
    if-lt p0, p1, :cond_1

    .line 34
    .line 35
    :goto_0
    const/4 p0, 0x1

    .line 36
    return p0

    .line 37
    :cond_1
    const/4 p0, 0x0

    .line 38
    return p0
.end method

.method public static final c(Ldl0;Lce2;)Z
    .locals 2

    .line 1
    if-nez p0, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return p0

    .line 5
    :cond_0
    invoke-virtual {p0}, Ldl0;->z()V

    .line 6
    .line 7
    .line 8
    iget v0, p0, Ldl0;->Y:I

    .line 9
    .line 10
    const/16 v1, 0x5a

    .line 11
    .line 12
    if-eq v0, v1, :cond_1

    .line 13
    .line 14
    const/16 v1, 0x10e

    .line 15
    .line 16
    if-eq v0, v1, :cond_1

    .line 17
    .line 18
    invoke-virtual {p0}, Ldl0;->z()V

    .line 19
    .line 20
    .line 21
    iget v0, p0, Ldl0;->a0:I

    .line 22
    .line 23
    invoke-virtual {p0}, Ldl0;->z()V

    .line 24
    .line 25
    .line 26
    iget p0, p0, Ldl0;->b0:I

    .line 27
    .line 28
    invoke-static {v0, p0, p1}, Lqy3;->b(IILce2;)Z

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    return p0

    .line 33
    :cond_1
    invoke-virtual {p0}, Ldl0;->z()V

    .line 34
    .line 35
    .line 36
    iget v0, p0, Ldl0;->b0:I

    .line 37
    .line 38
    invoke-virtual {p0}, Ldl0;->z()V

    .line 39
    .line 40
    .line 41
    iget p0, p0, Ldl0;->a0:I

    .line 42
    .line 43
    invoke-static {v0, p0, p1}, Lqy3;->b(IILce2;)Z

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    return p0
.end method

.method public static d(Le70;Lf70;)Lg70;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Le70;->getKey()Lf70;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    sget-object p0, Ltk0;->W:Ltk0;

    .line 15
    .line 16
    :cond_0
    return-object p0
.end method

.method public static e(Le70;Lg70;)Lg70;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Ltk0;->W:Ltk0;

    .line 5
    .line 6
    if-ne p1, v0, :cond_0

    .line 7
    .line 8
    return-object p0

    .line 9
    :cond_0
    new-instance v0, Ld30;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Ld30;-><init>(B)V

    .line 13
    .line 14
    .line 15
    invoke-interface {p1, p0, v0}, Lg70;->M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    check-cast p0, Lg70;

    .line 20
    .line 21
    return-object p0
.end method

.class public final Lp;
.super Lgh;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Ljava/lang/String;

.field public final synthetic b:Z

.field public final synthetic c:Lr;


# direct methods
.method public constructor <init>(Lr;Ljava/lang/String;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lp;->c:Lr;

    .line 5
    .line 6
    iput-object p2, p0, Lp;->a:Ljava/lang/String;

    .line 7
    .line 8
    iput-boolean p3, p0, Lp;->b:Z

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onFailureImpl(Lp90;)V
    .locals 3

    .line 1
    check-cast p1, Lo;

    .line 2
    .line 3
    invoke-virtual {p1}, Lo;->c()Ljava/lang/Throwable;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x1

    .line 8
    iget-object v2, p0, Lp;->c:Lr;

    .line 9
    .line 10
    iget-object p0, p0, Lp;->a:Ljava/lang/String;

    .line 11
    .line 12
    invoke-virtual {v2, p0, p1, v0, v1}, Lr;->k(Ljava/lang/String;Lp90;Ljava/lang/Throwable;Z)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final onNewResultImpl(Lp90;)V
    .locals 8

    .line 1
    move-object v2, p1

    .line 2
    check-cast v2, Lo;

    .line 3
    .line 4
    invoke-virtual {v2}, Lo;->f()Z

    .line 5
    .line 6
    .line 7
    move-result v5

    .line 8
    invoke-virtual {v2}, Lo;->d()F

    .line 9
    .line 10
    .line 11
    move-result v4

    .line 12
    invoke-interface {v2}, Lp90;->getResult()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    iget-object v0, p0, Lp;->c:Lr;

    .line 17
    .line 18
    if-eqz v3, :cond_0

    .line 19
    .line 20
    iget-object v1, p0, Lp;->a:Ljava/lang/String;

    .line 21
    .line 22
    iget-boolean v6, p0, Lp;->b:Z

    .line 23
    .line 24
    const/4 v7, 0x0

    .line 25
    invoke-virtual/range {v0 .. v7}, Lr;->l(Ljava/lang/String;Lp90;Ljava/lang/Object;FZZZ)V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    if-eqz v5, :cond_1

    .line 30
    .line 31
    new-instance p1, Ljava/lang/NullPointerException;

    .line 32
    .line 33
    invoke-direct {p1}, Ljava/lang/NullPointerException;-><init>()V

    .line 34
    .line 35
    .line 36
    const/4 v1, 0x1

    .line 37
    iget-object p0, p0, Lp;->a:Ljava/lang/String;

    .line 38
    .line 39
    invoke-virtual {v0, p0, v2, p1, v1}, Lr;->k(Ljava/lang/String;Lp90;Ljava/lang/Throwable;Z)V

    .line 40
    .line 41
    .line 42
    :cond_1
    return-void
.end method

.method public final onProgressUpdate(Lp90;)V
    .locals 3

    .line 1
    check-cast p1, Lo;

    .line 2
    .line 3
    invoke-virtual {p1}, Lo;->f()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-virtual {p1}, Lo;->d()F

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    iget-object v2, p0, Lp;->a:Ljava/lang/String;

    .line 12
    .line 13
    iget-object p0, p0, Lp;->c:Lr;

    .line 14
    .line 15
    invoke-virtual {p0, v2, p1}, Lr;->g(Ljava/lang/String;Lp90;)Z

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    if-nez v2, :cond_0

    .line 20
    .line 21
    const-string v0, "ignore_old_datasource @ onProgress"

    .line 22
    .line 23
    const/4 v1, 0x0

    .line 24
    invoke-virtual {p0, v0, v1}, Lr;->h(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 25
    .line 26
    .line 27
    invoke-interface {p1}, Lp90;->close()Z

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    if-nez v0, :cond_1

    .line 32
    .line 33
    iget-object p0, p0, Lr;->f:Lm01;

    .line 34
    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    iget-object p1, p0, Lm01;->e:Lkq0;

    .line 38
    .line 39
    const/4 v0, 0x3

    .line 40
    invoke-virtual {p1, v0}, Lkq0;->c(I)Landroid/graphics/drawable/Drawable;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    if-eqz v0, :cond_1

    .line 45
    .line 46
    iget v0, p1, Lkq0;->n0:I

    .line 47
    .line 48
    add-int/lit8 v0, v0, 0x1

    .line 49
    .line 50
    iput v0, p1, Lkq0;->n0:I

    .line 51
    .line 52
    invoke-virtual {p0, v1}, Lm01;->i(F)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p1}, Lkq0;->a()V

    .line 56
    .line 57
    .line 58
    :cond_1
    return-void
.end method

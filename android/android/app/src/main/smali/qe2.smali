.class public final Lqe2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public W:Lom;

.field public final X:Lgd2;

.field public final Y:Lc72;

.field public final Z:Ljava/lang/String;

.field public final a0:I

.field public final b0:Lb31;

.field public final c0:Lh31;

.field public final d0:Lte2;

.field public final e0:Lqe2;

.field public final f0:Lqe2;

.field public final g0:Lqe2;

.field public final h0:J

.field public final i0:J

.field public final j0:Lp4;


# direct methods
.method public constructor <init>(Lgd2;Lc72;Ljava/lang/String;ILb31;Lh31;Lte2;Lqe2;Lqe2;Lqe2;JJLp4;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lqe2;->X:Lgd2;

    .line 14
    .line 15
    iput-object p2, p0, Lqe2;->Y:Lc72;

    .line 16
    .line 17
    iput-object p3, p0, Lqe2;->Z:Ljava/lang/String;

    .line 18
    .line 19
    iput p4, p0, Lqe2;->a0:I

    .line 20
    .line 21
    iput-object p5, p0, Lqe2;->b0:Lb31;

    .line 22
    .line 23
    iput-object p6, p0, Lqe2;->c0:Lh31;

    .line 24
    .line 25
    iput-object p7, p0, Lqe2;->d0:Lte2;

    .line 26
    .line 27
    iput-object p8, p0, Lqe2;->e0:Lqe2;

    .line 28
    .line 29
    iput-object p9, p0, Lqe2;->f0:Lqe2;

    .line 30
    .line 31
    iput-object p10, p0, Lqe2;->g0:Lqe2;

    .line 32
    .line 33
    iput-wide p11, p0, Lqe2;->h0:J

    .line 34
    .line 35
    iput-wide p13, p0, Lqe2;->i0:J

    .line 36
    .line 37
    iput-object p15, p0, Lqe2;->j0:Lp4;

    .line 38
    .line 39
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lqe2;->d0:Lte2;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lte2;->close()V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    const-string p0, "response is not eligible for a body and must not be closed"

    .line 10
    .line 11
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final d()Lom;
    .locals 1

    .line 1
    iget-object v0, p0, Lqe2;->W:Lom;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    sget v0, Lom;->n:I

    .line 6
    .line 7
    iget-object v0, p0, Lqe2;->c0:Lh31;

    .line 8
    .line 9
    invoke-static {v0}, Lfw3;->b(Lh31;)Lom;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    iput-object v0, p0, Lqe2;->W:Lom;

    .line 14
    .line 15
    :cond_0
    return-object v0
.end method

.method public final e()Z
    .locals 1

    .line 1
    const/16 v0, 0xc8

    .line 2
    .line 3
    iget p0, p0, Lqe2;->a0:I

    .line 4
    .line 5
    if-gt v0, p0, :cond_0

    .line 6
    .line 7
    const/16 v0, 0x12b

    .line 8
    .line 9
    if-lt v0, p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public final h()Lpe2;
    .locals 3

    .line 1
    new-instance v0, Lpe2;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lqe2;->X:Lgd2;

    .line 7
    .line 8
    iput-object v1, v0, Lpe2;->a:Lgd2;

    .line 9
    .line 10
    iget-object v1, p0, Lqe2;->Y:Lc72;

    .line 11
    .line 12
    iput-object v1, v0, Lpe2;->b:Lc72;

    .line 13
    .line 14
    iget v1, p0, Lqe2;->a0:I

    .line 15
    .line 16
    iput v1, v0, Lpe2;->c:I

    .line 17
    .line 18
    iget-object v1, p0, Lqe2;->Z:Ljava/lang/String;

    .line 19
    .line 20
    iput-object v1, v0, Lpe2;->d:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v1, p0, Lqe2;->b0:Lb31;

    .line 23
    .line 24
    iput-object v1, v0, Lpe2;->e:Lb31;

    .line 25
    .line 26
    iget-object v1, p0, Lqe2;->c0:Lh31;

    .line 27
    .line 28
    invoke-virtual {v1}, Lh31;->e()Lg31;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    iput-object v1, v0, Lpe2;->f:Lg31;

    .line 33
    .line 34
    iget-object v1, p0, Lqe2;->d0:Lte2;

    .line 35
    .line 36
    iput-object v1, v0, Lpe2;->g:Lte2;

    .line 37
    .line 38
    iget-object v1, p0, Lqe2;->e0:Lqe2;

    .line 39
    .line 40
    iput-object v1, v0, Lpe2;->h:Lqe2;

    .line 41
    .line 42
    iget-object v1, p0, Lqe2;->f0:Lqe2;

    .line 43
    .line 44
    iput-object v1, v0, Lpe2;->i:Lqe2;

    .line 45
    .line 46
    iget-object v1, p0, Lqe2;->g0:Lqe2;

    .line 47
    .line 48
    iput-object v1, v0, Lpe2;->j:Lqe2;

    .line 49
    .line 50
    iget-wide v1, p0, Lqe2;->h0:J

    .line 51
    .line 52
    iput-wide v1, v0, Lpe2;->k:J

    .line 53
    .line 54
    iget-wide v1, p0, Lqe2;->i0:J

    .line 55
    .line 56
    iput-wide v1, v0, Lpe2;->l:J

    .line 57
    .line 58
    iget-object p0, p0, Lqe2;->j0:Lp4;

    .line 59
    .line 60
    iput-object p0, v0, Lpe2;->m:Lp4;

    .line 61
    .line 62
    return-object v0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Response{protocol="

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lqe2;->Y:Lc72;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, ", code="

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    iget v1, p0, Lqe2;->a0:I

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ", message="

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    iget-object v1, p0, Lqe2;->Z:Ljava/lang/String;

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v1, ", url="

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lqe2;->X:Lgd2;

    .line 39
    .line 40
    iget-object p0, p0, Lgd2;->b:Ly41;

    .line 41
    .line 42
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const/16 p0, 0x7d

    .line 46
    .line 47
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    return-object p0
.end method
